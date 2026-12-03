import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  UserIdSchema,
  UserNoIdSchema,
  UserSchema,
  OrganisationIdSchema,
  OrganisationNameSchema,
  OrganisationTypeSchema,
  OrganisationNoIdSchema,
  LogActionTypeSchema,
  LogIdSchema,
  LogTitleSchema,
  UUIDSchema,
  PageSearchFilterSchema,
  LimitSearchFilterSchema,
  DateRestSearchFilterSchema,
  DateIntervalRestSearchFilterSchema,
  ModelIdSchema,
  ModelNameSchema,
} from '../components'

export const adminHandler = new Hono()
  .post(
    '/admin/users/add',
    sValidator('json', Schema.toStandardSchemaV1(UserNoIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/edit/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/delete/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/users', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/users/view/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/organisations/add',
    sValidator('json', Schema.toStandardSchemaV1(OrganisationNoIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/organisations/edit/:organisationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(OrganisationNameSchema),
          type: Schema.optionalKey(OrganisationTypeSchema),
          nationality: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sector: Schema.optionalKey(Schema.NullOr(Schema.String)),
          contacts: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          local: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          uuid: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          restricted_to_domain: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                  ),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/organisations/delete/:organisationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/logs',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(PageSearchFilterSchema),
          limit: Schema.optionalKey(LimitSearchFilterSchema),
          id: Schema.optionalKey(LogIdSchema),
          title: Schema.optionalKey(LogTitleSchema),
          created: Schema.optionalKey(
            Schema.Union([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema]),
          ),
          model: Schema.optionalKey(ModelNameSchema),
          model_id: Schema.optionalKey(ModelIdSchema),
          action: Schema.optionalKey(LogActionTypeSchema),
          user_id: Schema.optionalKey(UserIdSchema),
          change: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Text search for log change property',
              jsonSchemaExamples: ['%name () => (ORGNAME)%'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          org: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Text search for log organisation name property',
              jsonSchemaExamples: ['ORG_%'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Text search for log change property',
              jsonSchemaExamples: ['%updated by User%'],
            }),
          ),
          ip: Schema.optionalKey(
            Schema.String.annotate({ description: 'Text search for log ip property' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
