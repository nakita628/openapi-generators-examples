import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const sensorsHandler = new Hono()
  .get(
    '/sensors/v3',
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
        count: Type.Optional(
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
    '/sensors/v3',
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
              Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
            range: Type.Object(
              {
                begin: Type.Number({
                  minimum: 0,
                  maximum: 100,
                  description:
                    'A minimum battery sensor alarm threshold value. Must be less than end.',
                }),
                end: Type.Number({
                  minimum: 0,
                  maximum: 100,
                  description:
                    'A maximum battery sensor alarm threshold value. Must be greater than begin.',
                }),
              },
              { additionalProperties: false },
            ),
            type: Type.Literal('battery', { description: 'The sensor type.' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
            range: Type.Object(
              {
                begin: Type.Number({
                  minimum: 0,
                  maximum: 100,
                  description:
                    'A minimum humidity sensor alarm threshold value. Must be less than end.',
                }),
                end: Type.Number({
                  minimum: 0,
                  maximum: 100,
                  description:
                    'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
                }),
              },
              { additionalProperties: false },
            ),
            type: Type.Literal('humidity', { description: 'The sensor type.' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
            range: Type.Object(
              {
                begin: Type.Number({
                  minimum: 300,
                  maximum: 1500,
                  description:
                    'A minimum pressure sensor alarm threshold value. Must be less than end.',
                }),
                end: Type.Number({
                  minimum: 300,
                  maximum: 1500,
                  description:
                    'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
                }),
              },
              { additionalProperties: false },
            ),
            type: Type.Literal('pressure', { description: 'The sensor type.' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
            range: Type.Object(
              {
                begin: Type.Number({
                  minimum: -70,
                  maximum: 100,
                  description:
                    'A minimum temperature sensor alarm threshold value. Must be less than end.',
                }),
                end: Type.Number({
                  minimum: -70,
                  maximum: 100,
                  description:
                    'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
                }),
              },
              { additionalProperties: false },
            ),
            type: Type.Literal('temperature', { description: 'The sensor type.' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
            type: Type.Union([Type.Literal('attach'), Type.Literal('tamper')], {
              description: 'The sensor type.',
            }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
            threshold: Type.Object(
              {
                value: Type.Number({
                  minimum: 2,
                  maximum: 100,
                  description: 'An acceleration sensor alarm threshold value.',
                }),
              },
              { additionalProperties: false },
            ),
            type: Type.Literal('acceleration', { description: 'The sensor type.' }),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sensors/v3',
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
  .get('/sensors/v3/health', (c) => { throw new Error('Not implemented') })
  .get('/sensors/v3/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/sensors/v3/:sensorRuleId',
    tbValidator(
      'param',
      Type.Object({
        sensorRuleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sensors/v3/:sensorRuleId',
    tbValidator(
      'param',
      Type.Object({
        sensorRuleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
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
              Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
            range: Type.Object(
              {
                begin: Type.Number({
                  minimum: 0,
                  maximum: 100,
                  description:
                    'A minimum battery sensor alarm threshold value. Must be less than end.',
                }),
                end: Type.Number({
                  minimum: 0,
                  maximum: 100,
                  description:
                    'A maximum battery sensor alarm threshold value. Must be greater than begin.',
                }),
              },
              { additionalProperties: false },
            ),
            type: Type.Literal('battery', { description: 'The sensor type.' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
            range: Type.Object(
              {
                begin: Type.Number({
                  minimum: 0,
                  maximum: 100,
                  description:
                    'A minimum humidity sensor alarm threshold value. Must be less than end.',
                }),
                end: Type.Number({
                  minimum: 0,
                  maximum: 100,
                  description:
                    'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
                }),
              },
              { additionalProperties: false },
            ),
            type: Type.Literal('humidity', { description: 'The sensor type.' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
            range: Type.Object(
              {
                begin: Type.Number({
                  minimum: 300,
                  maximum: 1500,
                  description:
                    'A minimum pressure sensor alarm threshold value. Must be less than end.',
                }),
                end: Type.Number({
                  minimum: 300,
                  maximum: 1500,
                  description:
                    'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
                }),
              },
              { additionalProperties: false },
            ),
            type: Type.Literal('pressure', { description: 'The sensor type.' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
            range: Type.Object(
              {
                begin: Type.Number({
                  minimum: -70,
                  maximum: 100,
                  description:
                    'A minimum temperature sensor alarm threshold value. Must be less than end.',
                }),
                end: Type.Number({
                  minimum: -70,
                  maximum: 100,
                  description:
                    'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
                }),
              },
              { additionalProperties: false },
            ),
            type: Type.Literal('temperature', { description: 'The sensor type.' }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
            type: Type.Union([Type.Literal('attach'), Type.Literal('tamper')], {
              description: 'The sensor type.',
            }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Sensor rule description' }),
            ),
            name: Type.Optional(Type.String({ maxLength: 50, description: 'Sensor rule name' })),
            threshold: Type.Object(
              {
                value: Type.Number({
                  minimum: 2,
                  maximum: 100,
                  description: 'An acceleration sensor alarm threshold value.',
                }),
              },
              { additionalProperties: false },
            ),
            type: Type.Literal('acceleration', { description: 'The sensor type.' }),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sensors/v3/:sensorRuleId',
    tbValidator(
      'param',
      Type.Object({
        sensorRuleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
