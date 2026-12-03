import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const rulesHandler = new Hono()
  .get(
    '/rules/v4',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
        pageToken: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/v4',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
            threshold: Type.Object(
              {
                durationS: Type.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description: 'Duration in seconds',
                }),
              },
              {
                additionalProperties: false,
                description:
                  'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
              },
            ),
            type: Type.Literal('utilization', { description: 'The rule type' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
            threshold: Type.Object(
              {
                durationS: Type.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description: 'Duration in seconds',
                }),
              },
              {
                additionalProperties: false,
                description:
                  'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
              },
            ),
            type: Type.Literal('detention', { description: 'The rule type' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
            threshold: Type.Object(
              {
                durationS: Type.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description: 'Duration in seconds',
                }),
              },
              {
                additionalProperties: false,
                description:
                  'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
              },
            ),
            type: Type.Literal('dwelling', { description: 'The rule type' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Rule description' }),
            ),
            geofenceId: Type.String({ format: 'uuid', description: 'Geofence ID' }),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
            threshold: Type.Object(
              {
                maxVolume: Type.Optional(
                  Type.Integer({ minimum: 0, description: 'A maximum volume of stock' }),
                ),
                minVolume: Type.Optional(
                  Type.Integer({ minimum: 0, description: 'A minimum volume of stock' }),
                ),
              },
              { additionalProperties: false },
            ),
            type: Type.Literal('stock', { description: 'The rule type' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
            type: Type.Literal('online', { description: 'The rule type' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
            threshold: Type.Object(
              {
                after: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description:
                      'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                  }),
                ),
                before: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description:
                      'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            type: Type.Literal('shipmentSchedule', { description: 'The rule type' }),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/v4',
    tbValidator(
      'query',
      Type.Object({
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ format: 'uuid' })),
        'x-confirm': Type.Literal('true'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rules/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/rules/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/rules/v4/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rules/v4/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
            threshold: Type.Object(
              {
                durationS: Type.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description: 'Duration in seconds',
                }),
              },
              {
                additionalProperties: false,
                description:
                  'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
              },
            ),
            type: Type.Literal('utilization', { description: 'The rule type' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
            threshold: Type.Object(
              {
                durationS: Type.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description: 'Duration in seconds',
                }),
              },
              {
                additionalProperties: false,
                description:
                  'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
              },
            ),
            type: Type.Literal('detention', { description: 'The rule type' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
            threshold: Type.Object(
              {
                durationS: Type.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description: 'Duration in seconds',
                }),
              },
              {
                additionalProperties: false,
                description:
                  'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
              },
            ),
            type: Type.Literal('dwelling', { description: 'The rule type' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Rule description' }),
            ),
            geofenceId: Type.String({ format: 'uuid', description: 'Geofence ID' }),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
            threshold: Type.Object(
              {
                maxVolume: Type.Optional(
                  Type.Integer({ minimum: 0, description: 'A maximum volume of stock' }),
                ),
                minVolume: Type.Optional(
                  Type.Integer({ minimum: 0, description: 'A minimum volume of stock' }),
                ),
              },
              { additionalProperties: false },
            ),
            type: Type.Literal('stock', { description: 'The rule type' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
            type: Type.Literal('online', { description: 'The rule type' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Rule name' })),
            threshold: Type.Object(
              {
                after: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description:
                      'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                  }),
                ),
                before: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 2147483647,
                    description:
                      'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            type: Type.Literal('shipmentSchedule', { description: 'The rule type' }),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/v4/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
