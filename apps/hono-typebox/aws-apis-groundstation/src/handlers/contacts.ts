import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ContactStatusSchema } from '../components'

export const contactsHandler = new Hono().post(
  '/contacts',
  tbValidator(
    'query',
    Type.Object({
      maxResults: Type.Optional(Type.String()),
      nextToken: Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      endTime: Type.String({ format: 'date-time', description: 'End time of a contact in UTC.' }),
      groundStation: Type.Optional(
        Type.String({
          pattern: '^[ a-zA-Z0-9-._:=]{4,256}$',
          minLength: 4,
          maxLength: 500,
          description: 'Name of a ground station.',
        }),
      ),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'Maximum number of contacts returned.',
        }),
      ),
      missionProfileArn: Type.Optional(Type.String({ description: 'ARN of a mission profile.' })),
      nextToken: Type.Optional(
        Type.String({
          pattern: '^[A-Za-z0-9-/+_.=]+$',
          minLength: 3,
          maxLength: 1000,
          description:
            'Next token returned in the request of a previous <code>ListContacts</code> call. Used to get the next page of results.',
        }),
      ),
      satelliteArn: Type.Optional(Type.String({ description: 'ARN of a satellite.' })),
      startTime: Type.String({
        format: 'date-time',
        description: 'Start time of a contact in UTC.',
      }),
      statusList: Type.Array(ContactStatusSchema, {
        minItems: 0,
        maxItems: 500,
        description: 'Status of a contact reservation.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
