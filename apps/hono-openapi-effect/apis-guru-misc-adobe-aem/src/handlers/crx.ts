import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { InstallStatusSchema } from '../components'

export const crxHandler = new Hono()
  .post(
    '/crx/explorer/ui/setpassword.jsp',
    describeRoute({
      operationId: 'postSetPassword',
      responses: {
        default: {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ old: Schema.String, plain: Schema.String, verify: Schema.String }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InstallStatusSchema)),
            },
          },
          description: 'Retrieved CRX package manager install status',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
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
          content: { 'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ cmd: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crx/packmgr/service/.json/:path',
    describeRoute({
      operationId: 'postPackageServiceJson',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cmd: Schema.String,
          groupName: Schema.optionalKey(Schema.String),
          packageName: Schema.optionalKey(Schema.String),
          packageVersion: Schema.optionalKey(Schema.String),
          _charset_: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          recursive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ package: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crx/packmgr/service/script.html',
    describeRoute({
      operationId: 'getPackageManagerServlet',
      responses: {
        '404': {
          content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Package Manager Servlet is disabled',
        },
        '405': {
          content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Default response',
        },
      },
      tags: ['crx'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupName: Schema.String,
          packageName: Schema.String,
          version: Schema.String,
          path: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          _charset_: Schema.optionalKey(Schema.String),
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
          content: { 'plain/text': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'CRXDE is enabled',
        },
        '404': {
          content: { 'plain/text': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'CRXDE is disabled',
        },
      },
      tags: ['crx'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
