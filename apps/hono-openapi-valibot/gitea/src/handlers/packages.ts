import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PackageResponse,
  PackageFileListResponse,
  PackageListResponse,
  EmptyResponse,
  ErrorResponse,
} from '../components'

export const packagesHandler = new Hono()
  .get(
    '/packages/:owner',
    describeRoute({
      operationId: 'listPackages',
      responses: { '200': PackageListResponse, default: ErrorResponse },
      summary: 'Gets all packages of an owner',
      tags: ['package'],
    }),
    validator('param', v.object({ owner: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          type: v.picklist([
            'alpine',
            'arch',
            'cargo',
            'chef',
            'composer',
            'conan',
            'conda',
            'container',
            'cran',
            'debian',
            'generic',
            'go',
            'helm',
            'maven',
            'npm',
            'nuget',
            'pub',
            'pypi',
            'rpm',
            'rubygems',
            'swift',
            'terraform',
            'terraform-module',
            'vagrant',
          ]),
          q: v.string(),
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
    validator('param', v.object({ owner: v.string(), type: v.string(), name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
    validator('param', v.object({ owner: v.string(), type: v.string(), name: v.string() })),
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
    validator('param', v.object({ owner: v.string(), type: v.string(), name: v.string() })),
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
      v.object({ owner: v.string(), type: v.string(), name: v.string(), repo_name: v.string() }),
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
    validator('param', v.object({ owner: v.string(), type: v.string(), name: v.string() })),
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
      v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }),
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
      v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }),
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
      v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
