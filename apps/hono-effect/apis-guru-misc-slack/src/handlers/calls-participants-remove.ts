import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const callsParticipantsRemoveHandler = new Hono().post(
  '/calls.participants.remove',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description: '`id` returned by the [`calls.add`](/methods/calls.add) method.',
        }),
        users: Schema.String.annotate({
          description:
            'The list of users to remove as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
