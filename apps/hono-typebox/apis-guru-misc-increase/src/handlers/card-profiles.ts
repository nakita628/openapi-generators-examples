import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateACardProfileParametersSchema } from '../components'

export const cardProfilesHandler = new Hono()
  .get(
    '/card_profiles',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(
          Type.String({ description: 'Return the page of entries after this one.' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'status.in': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('rejected'),
              Type.Literal('active'),
              Type.Literal('archived'),
            ]),
            {
              description:
                'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/card_profiles', tbValidator('json', CreateACardProfileParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/card_profiles/:card_profile_id',
    tbValidator(
      'param',
      Type.Object({
        card_profile_id: Type.String({ description: 'The identifier of the Card Profile.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
