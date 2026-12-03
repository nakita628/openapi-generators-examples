import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  PostOrgMembersRequestSchema,
  PostOrgMemberRequestSchema,
  UpdateOrgSettingsRequestSchema,
} from '../components'

export const orgsHandler = new Hono()
  .get(
    '/orgs/:orgSlugOrId/billed-usage',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgSlugOrId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          format: Schema.optionalKey(Schema.Literal('csv')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlugOrId/billed-usage-history',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgSlugOrId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlug/instances',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgSlug: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          id: Schema.optionalKey(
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
          idIn: Schema.optionalKey(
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
          name: Schema.optionalKey(Schema.String),
          nameIn: Schema.optionalKey(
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
          plan: Schema.optionalKey(
            Schema.Literals([
              'free',
              'free-trial',
              'gcloud',
              'enterprise',
              'advanced',
              'payg',
              'fedramp',
              'trial',
              'logsdemo',
              'starter',
              'starter-prom',
              'basic',
              'basic-prom',
              'bundled',
              'fog',
            ]),
          ),
          planIn: Schema.optionalKey(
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
                  Schema.Literals([
                    'free',
                    'free-trial',
                    'gcloud',
                    'enterprise',
                    'advanced',
                    'payg',
                    'fedramp',
                    'trial',
                    'logsdemo',
                    'starter',
                    'starter-prom',
                    'basic',
                    'basic-prom',
                    'bundled',
                    'fog',
                  ]),
                ),
              ),
            ),
          ),
          planNot: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          slugIn: Schema.optionalKey(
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
          url: Schema.optionalKey(Schema.String),
          urlIn: Schema.optionalKey(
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
  .get(
    '/orgs/:slugOrId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/check-visibility',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billing: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          privacy: Schema.optionalKey(Schema.String),
          privacyIn: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostOrgMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members/:usernameOrId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slugOrId: Schema.String, usernameOrId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members/:usernameOrId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slugOrId: Schema.String, usernameOrId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostOrgMemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:slugOrId/members/:usernameOrId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slugOrId: Schema.String, usernameOrId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateOrgSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
