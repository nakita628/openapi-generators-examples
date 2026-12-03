import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DisplayPreferencesDtoSchema } from '../components'

export const displayPreferencesHandler = new Hono()
  .get(
    '/DisplayPreferences/:displayPreferencesId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayPreferencesId: Schema.String.annotate({ description: 'Display preferences id.' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          client: Schema.String.annotate({ description: 'Client.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/DisplayPreferences/:displayPreferencesId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayPreferencesId: Schema.String.annotate({ description: 'Display preferences id.' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User Id.' }),
          client: Schema.String.annotate({ description: 'Client.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DisplayPreferencesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
