import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateServiceAccountBodySchema,
  CreateServiceAccountTokenBodySchema,
  PostInstancesRequestSchema,
  PostInstanceRequestSchema,
  PostInstancePluginsRequestSchema,
  PostInstancePluginRequestSchema,
} from '../components'

export const instancesHandler = new Hono()
  .get(
    '/instances',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster: Schema.optionalKey(Schema.String),
          clusterIdIn: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          hosted: Schema.optionalKey(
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
          id: Schema.optionalKey(Schema.String),
          idIn: Schema.optionalKey(Schema.String),
          idMin: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          includeLabels: Schema.optionalKey(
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
          includePromCurrentActiveSeries: Schema.optionalKey(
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
          labels: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          nameIn: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(
            Schema.Literals([
              'id',
              'name',
              'version',
              'createdAt',
              'runningVersion',
              'billingActiveUsers',
              'billingGrafanaActiveUsers',
              'billingOnCallActiveUsers',
              'currentActiveUsers',
              'currentActiveAdminUsers',
              'currentActiveEditorUsers',
              'currentActiveViewerUsers',
            ]),
          ),
          orgId: Schema.optionalKey(Schema.String),
          orgIdIn: Schema.optionalKey(Schema.String),
          orgSlug: Schema.optionalKey(Schema.String),
          orgSlugIn: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          plan: Schema.optionalKey(Schema.String),
          planIn: Schema.optionalKey(Schema.String),
          planNot: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          regionIn: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          slug: Schema.optionalKey(Schema.String),
          slugIn: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          updatedOrCreatedAtMin: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          url: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
          versionIn: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          versionNot: Schema.optionalKey(Schema.String),
          versionNotIn: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostInstancesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config: Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostInstanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/plugins',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          orderBy: Schema.optionalKey(
            Schema.Literals(['instanceId', 'pluginId', 'pluginSlug', 'pluginName']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/plugins',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostInstancePluginsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ instanceId: Schema.String, pluginSlugOrId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ instanceId: Schema.String, pluginSlugOrId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostInstancePluginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ instanceId: Schema.String, pluginSlugOrId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          noRestart: Schema.optionalKey(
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/readiness',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/connections',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateServiceAccountBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perpage: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'number of service accounts per page' }),
          ),
          page: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'page number to return' }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ description: 'filter by service account name or login' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
          serviceAccountId: Schema.String.annotate({ description: 'id of the service account' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
          serviceAccountId: Schema.String.annotate({ description: 'id of the service account' }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
          serviceAccountId: Schema.String.annotate({ description: 'id of the service account' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
          serviceAccountId: Schema.String.annotate({ description: 'id of the service account' }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateServiceAccountTokenBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens/:tokenId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
          serviceAccountId: Schema.String.annotate({ description: 'id of the service account' }),
          tokenId: Schema.String.annotate({ description: 'id of the service account token' }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'only return users seen in the last month, ignored when activeSince is set',
            }),
          ),
          activeSince: Schema.optionalKey(
            Schema.String.annotate({ description: 'only return users seen since this timestamp' }),
          ),
          includeInternal: Schema.optionalKey(
            Schema.String.annotate({ description: 'include Grafana Labs internal users' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
