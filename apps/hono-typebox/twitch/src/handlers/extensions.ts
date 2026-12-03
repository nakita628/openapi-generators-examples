import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  SetExtensionConfigurationSegmentBodySchema,
  SetExtensionRequiredConfigurationBodySchema,
  SendExtensionPubSubMessageBodySchema,
  SendExtensionChatMessageBodySchema,
} from '../components'

export const extensionsHandler = new Hono()
  .get(
    '/extensions/transactions',
    tbValidator(
      'query',
      Type.Object({
        extension_id: Type.String(),
        id: Type.Optional(Type.Array(Type.String())),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/configurations',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.Optional(Type.String()),
        extension_id: Type.String(),
        segment: Type.Union([
          Type.Literal('broadcaster'),
          Type.Literal('developer'),
          Type.Literal('global'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extensions/configurations',
    tbValidator('json', SetExtensionConfigurationSegmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extensions/required_configuration',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    tbValidator('json', SetExtensionRequiredConfigurationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/extensions/pubsub', tbValidator('json', SendExtensionPubSubMessageBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extensions/live',
    tbValidator(
      'query',
      Type.Object({
        extension_id: Type.String(),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/extensions/jwt/secrets', (c) => { throw new Error('Not implemented') })
  .post(
    '/extensions/jwt/secrets',
    tbValidator(
      'query',
      Type.Object({
        extension_id: Type.String(),
        delay: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extensions/chat',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    tbValidator('json', SendExtensionChatMessageBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions',
    tbValidator(
      'query',
      Type.Object({ extension_id: Type.String(), extension_version: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/released',
    tbValidator(
      'query',
      Type.Object({ extension_id: Type.String(), extension_version: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
