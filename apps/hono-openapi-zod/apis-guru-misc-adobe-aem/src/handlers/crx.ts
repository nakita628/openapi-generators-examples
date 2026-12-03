import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { InstallStatusSchema } from '../components'

export const crxHandler = new Hono()
  .post(
    '/crx/explorer/ui/setpassword.jsp',
    describeRoute({
      operationId: 'postSetPassword',
      responses: {
        default: {
          content: { 'text/plain': { schema: resolver(z.string()) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator('query', z.object({ old: z.string(), plain: z.string(), verify: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crx/packmgr/installstatus.jsp',
    describeRoute({
      operationId: 'getInstallStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InstallStatusSchema) } },
          description: 'Retrieved CRX package manager install status',
        },
        default: {
          content: { 'application/json': { schema: resolver(z.string()) } },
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
          content: { 'text/xml': { schema: resolver(z.string()) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator('query', z.object({ cmd: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crx/packmgr/service/.json/:path',
    describeRoute({
      operationId: 'postPackageServiceJson',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator(
      'query',
      z.object({
        cmd: z.string(),
        groupName: z.string().exactOptional(),
        packageName: z.string().exactOptional(),
        packageVersion: z.string().exactOptional(),
        _charset_: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
        recursive: z.stringbool().exactOptional(),
      }),
    ),
    validator('form', z.object({ package: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crx/packmgr/service/script.html',
    describeRoute({
      operationId: 'getPackageManagerServlet',
      responses: {
        '404': {
          content: { 'text/html': { schema: resolver(z.string()) } },
          description: 'Package Manager Servlet is disabled',
        },
        '405': {
          content: { 'text/html': { schema: resolver(z.string()) } },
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
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator(
      'query',
      z.object({
        groupName: z.string(),
        packageName: z.string(),
        version: z.string(),
        path: z.string(),
        filter: z.string().exactOptional(),
        _charset_: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crx/server/crx.default/jcr:root/.1.json',
    describeRoute({
      operationId: 'getCrxdeStatus',
      responses: {
        '200': {
          content: { 'plain/text': { schema: resolver(z.string()) } },
          description: 'CRXDE is enabled',
        },
        '404': {
          content: { 'plain/text': { schema: resolver(z.string()) } },
          description: 'CRXDE is disabled',
        },
      },
      tags: ['crx'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
