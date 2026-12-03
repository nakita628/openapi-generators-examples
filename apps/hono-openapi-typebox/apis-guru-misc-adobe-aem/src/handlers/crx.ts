import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { InstallStatusSchema } from '../components'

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

export const crxHandler = new Hono()
  .post(
    '/crx/explorer/ui/setpassword.jsp',
    describeRoute({
      operationId: 'postSetPassword',
      responses: {
        default: {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ old: Type.String(), plain: Type.String(), verify: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crx/packmgr/installstatus.jsp',
    describeRoute({
      operationId: 'getInstallStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InstallStatusSchema)) },
          },
          description: 'Retrieved CRX package manager install status',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crx/packmgr/service.jsp',
    describeRoute({
      operationId: 'postPackageService',
      responses: {
        default: {
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ cmd: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crx/packmgr/service/.json/:path',
    describeRoute({
      operationId: 'postPackageServiceJson',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cmd: Type.String(),
          groupName: Type.Optional(Type.String()),
          packageName: Type.Optional(Type.String()),
          packageVersion: Type.Optional(Type.String()),
          _charset_: Type.Optional(Type.String()),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          recursive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('form', toStandardSchemaV1(Type.Object({ package: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crx/packmgr/service/script.html',
    describeRoute({
      operationId: 'getPackageManagerServlet',
      responses: {
        '404': {
          content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Package Manager Servlet is disabled',
        },
        '405': {
          content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Package Manager Servlet is active',
        },
      },
      tags: ['crx'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crx/packmgr/update.jsp',
    describeRoute({
      operationId: 'postPackageUpdate',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          groupName: Type.String(),
          packageName: Type.String(),
          version: Type.String(),
          path: Type.String(),
          filter: Type.Optional(Type.String()),
          _charset_: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crx/server/crx.default/jcr:root/.1.json',
    describeRoute({
      operationId: 'getCrxdeStatus',
      responses: {
        '200': {
          content: { 'plain/text': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'CRXDE is enabled',
        },
        '404': {
          content: { 'plain/text': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'CRXDE is disabled',
        },
      },
      tags: ['crx'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
