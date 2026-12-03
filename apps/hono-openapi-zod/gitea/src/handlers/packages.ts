import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ owner: z.string() })),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z
          .enum([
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
          ])
          .exactOptional(),
        q: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ owner: z.string(), type: z.string(), name: z.string() })),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ owner: z.string(), type: z.string(), name: z.string() })),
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
    validator('param', z.object({ owner: z.string(), type: z.string(), name: z.string() })),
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
      z.object({ owner: z.string(), type: z.string(), name: z.string(), repo_name: z.string() }),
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
    validator('param', z.object({ owner: z.string(), type: z.string(), name: z.string() })),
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
      z.object({ owner: z.string(), type: z.string(), name: z.string(), version: z.string() }),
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
      z.object({ owner: z.string(), type: z.string(), name: z.string(), version: z.string() }),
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
      z.object({ owner: z.string(), type: z.string(), name: z.string(), version: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
