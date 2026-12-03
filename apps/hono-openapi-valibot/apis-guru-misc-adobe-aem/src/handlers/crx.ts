import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { InstallStatusSchema } from '../components'

export const crxHandler = new Hono()
  .post(
    '/crx/explorer/ui/setpassword.jsp',
    describeRoute({
      operationId: 'postSetPassword',
      responses: {
        default: {
          content: { 'text/plain': { schema: resolver(v.string()) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator('query', v.object({ old: v.string(), plain: v.string(), verify: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.string()) } },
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
          content: { 'text/xml': { schema: resolver(v.string()) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator('query', v.object({ cmd: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crx/packmgr/service/.json/:path',
    describeRoute({
      operationId: 'postPackageServiceJson',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'query',
      v.object({
        cmd: v.string(),
        groupName: v.optional(v.string()),
        packageName: v.optional(v.string()),
        packageVersion: v.optional(v.string()),
        _charset_: v.optional(v.string()),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        recursive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    validator('form', v.partial(v.object({ package: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crx/packmgr/service/script.html',
    describeRoute({
      operationId: 'getPackageManagerServlet',
      responses: {
        '404': {
          content: { 'text/html': { schema: resolver(v.string()) } },
          description: 'Package Manager Servlet is disabled',
        },
        '405': {
          content: { 'text/html': { schema: resolver(v.string()) } },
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
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator(
      'query',
      v.object({
        groupName: v.string(),
        packageName: v.string(),
        version: v.string(),
        path: v.string(),
        filter: v.optional(v.string()),
        _charset_: v.optional(v.string()),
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
          content: { 'plain/text': { schema: resolver(v.string()) } },
          description: 'CRXDE is enabled',
        },
        '404': {
          content: { 'plain/text': { schema: resolver(v.string()) } },
          description: 'CRXDE is disabled',
        },
      },
      tags: ['crx'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
