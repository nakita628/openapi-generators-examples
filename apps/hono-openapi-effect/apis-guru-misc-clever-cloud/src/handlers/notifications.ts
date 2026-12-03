import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/emailhooks/:ownerId',
    describeRoute({
      description: 'list created e-mail hooks',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/emailhooks/:ownerId',
    describeRoute({
      description: 'create a hook for e-mail notifications',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/emailhooks/:ownerId/:id',
    describeRoute({
      description: 'edit an e-mail hook',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/emailhooks/:ownerId/:id',
    describeRoute({
      description: 'delete an e-mail hook',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/info/events',
    describeRoute({
      description: 'list available events',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'events'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/info/webhookformats',
    describeRoute({
      description: 'list available webhook formats',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/webhooks/:ownerId',
    describeRoute({
      description: 'list created hooks',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/webhooks/:ownerId',
    describeRoute({
      description: 'create a hook for notifications',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/webhooks/:ownerId/:id',
    describeRoute({
      description: 'edit a hook',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/webhooks/:ownerId/:id',
    describeRoute({
      description: 'delete a hook',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
