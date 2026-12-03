import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  PasskeyAuthenticationFinishDtoSchema,
  PasskeyRegistrationFinishDtoSchema,
  PasskeyUpdateDtoSchema,
} from '../components'

export const passkeysHandler = new Hono()
  .get(
    '/passkeys',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/passkeys/authentication/finish',
    sValidator('json', Schema.toStandardSchemaV1(PasskeyAuthenticationFinishDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/passkeys/authentication/start', (c) => { throw new Error('Not implemented') })
  .post(
    '/passkeys/registration/finish',
    sValidator('json', Schema.toStandardSchemaV1(PasskeyRegistrationFinishDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/passkeys/registration/start', (c) => { throw new Error('Not implemented') })
  .get(
    '/passkeys/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/passkeys/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/passkeys/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PasskeyUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
