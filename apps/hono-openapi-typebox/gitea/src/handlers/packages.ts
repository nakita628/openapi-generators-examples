import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PackageResponse,
  PackageFileListResponse,
  PackageListResponse,
  EmptyResponse,
  ErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const packagesHandler = new Hono()
  .get(
    '/packages/:owner',
    describeRoute({
      operationId: 'listPackages',
      responses: { '200': PackageListResponse, default: ErrorResponse },
      summary: 'Gets all packages of an owner',
      tags: ['package'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ owner: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Literal('alpine'),
              Type.Literal('arch'),
              Type.Literal('cargo'),
              Type.Literal('chef'),
              Type.Literal('composer'),
              Type.Literal('conan'),
              Type.Literal('conda'),
              Type.Literal('container'),
              Type.Literal('cran'),
              Type.Literal('debian'),
              Type.Literal('generic'),
              Type.Literal('go'),
              Type.Literal('helm'),
              Type.Literal('maven'),
              Type.Literal('npm'),
              Type.Literal('nuget'),
              Type.Literal('pub'),
              Type.Literal('pypi'),
              Type.Literal('rpm'),
              Type.Literal('rubygems'),
              Type.Literal('swift'),
              Type.Literal('terraform'),
              Type.Literal('terraform-module'),
              Type.Literal('vagrant'),
            ]),
          ),
          q: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name',
    describeRoute({
      operationId: 'listPackageVersions',
      responses: { '200': PackageListResponse, default: ErrorResponse },
      summary: 'Gets all versions of a package',
      tags: ['package'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ owner: Type.String(), type: Type.String(), name: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/packages/:owner/:type/:name',
    describeRoute({
      operationId: 'deletePackage',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a package',
      tags: ['package'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ owner: Type.String(), type: Type.String(), name: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name/-/latest',
    describeRoute({
      operationId: 'getLatestPackageVersion',
      responses: { '200': PackageResponse, default: ErrorResponse },
      summary: 'Gets the latest version of a package',
      tags: ['package'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ owner: Type.String(), type: Type.String(), name: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/packages/:owner/:type/:name/-/link/:repo_name',
    describeRoute({
      operationId: 'linkPackage',
      responses: { '201': EmptyResponse, default: ErrorResponse },
      summary: 'Link a package to a repository',
      tags: ['package'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          owner: Type.String(),
          type: Type.String(),
          name: Type.String(),
          repo_name: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/packages/:owner/:type/:name/-/unlink',
    describeRoute({
      operationId: 'unlinkPackage',
      responses: { '201': EmptyResponse, default: ErrorResponse },
      summary: 'Unlink a package from a repository',
      tags: ['package'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ owner: Type.String(), type: Type.String(), name: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name/:version',
    describeRoute({
      operationId: 'getPackage',
      responses: { '200': PackageResponse, default: ErrorResponse },
      summary: 'Gets a package',
      tags: ['package'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          owner: Type.String(),
          type: Type.String(),
          name: Type.String(),
          version: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/packages/:owner/:type/:name/:version',
    describeRoute({
      operationId: 'deletePackageVersion',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a package version',
      tags: ['package'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          owner: Type.String(),
          type: Type.String(),
          name: Type.String(),
          version: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/packages/:owner/:type/:name/:version/files',
    describeRoute({
      operationId: 'listPackageFiles',
      responses: { '200': PackageFileListResponse, default: ErrorResponse },
      summary: 'Gets all files of a package',
      tags: ['package'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          owner: Type.String(),
          type: Type.String(),
          name: Type.String(),
          version: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
