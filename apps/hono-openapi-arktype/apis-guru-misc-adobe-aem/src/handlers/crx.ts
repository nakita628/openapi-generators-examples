import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { InstallStatusSchema } from '../components'

export const crxHandler = new Hono()
  .post(
    '/crx/explorer/ui/setpassword.jsp',
    describeRoute({
      operationId: 'postSetPassword',
      responses: {
        default: {
          content: { 'text/plain': { schema: resolver(type('string')) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator('query', type({ old: 'string', plain: 'string', verify: 'string' })),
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
          content: { 'application/json': { schema: resolver(type('string')) } },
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
          content: { 'text/xml': { schema: resolver(type('string')) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator('query', type({ cmd: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crx/packmgr/service/.json/:path',
    describeRoute({
      operationId: 'postPackageServiceJson',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator('param', type({ path: 'string' })),
    validator(
      'query',
      type({
        cmd: 'string',
        'groupName?': 'string',
        'packageName?': 'string',
        'packageVersion?': 'string',
        '_charset_?': 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('form', type({ 'package?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crx/packmgr/service/script.html',
    describeRoute({
      operationId: 'getPackageManagerServlet',
      responses: {
        '404': {
          content: { 'text/html': { schema: resolver(type('string')) } },
          description: 'Package Manager Servlet is disabled',
        },
        '405': {
          content: { 'text/html': { schema: resolver(type('string')) } },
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
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator(
      'query',
      type({
        groupName: 'string',
        packageName: 'string',
        version: 'string',
        path: 'string',
        'filter?': 'string',
        '_charset_?': 'string',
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
          content: { 'plain/text': { schema: resolver(type('string')) } },
          description: 'CRXDE is enabled',
        },
        '404': {
          content: { 'plain/text': { schema: resolver(type('string')) } },
          description: 'CRXDE is disabled',
        },
      },
      tags: ['crx'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
