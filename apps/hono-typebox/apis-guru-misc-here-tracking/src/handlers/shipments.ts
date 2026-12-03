import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const shipmentsHandler = new Hono()
  .get(
    '/shipments/v4',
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
        status: Type.Optional(
          Type.Union([
            Type.Literal('pending'),
            Type.Literal('ongoing'),
            Type.Literal('completed'),
            Type.Literal('cancelled'),
          ]),
        ),
        startedBefore: Type.Optional(Type.String({ format: 'date-time' })),
        startedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        endedBefore: Type.Optional(Type.String({ format: 'date-time' })),
        endedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        name: Type.Optional(Type.String()),
        shipmentPlanId: Type.Optional(
          Type.String({
            pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
            description: 'Shipment plan ID',
          }),
        ),
        shipmentId: Type.Optional(Type.String()),
        isSubShipment: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        sort: Type.Optional(
          Type.Union([
            Type.String({
              pattern:
                '^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$',
            }),
            Type.Array(
              Type.String({
                pattern:
                  '^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$',
              }),
            ),
          ]),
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
    '/shipments/v4',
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
            autoStart: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                default: true,
              }),
            ),
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
            ),
            name: Type.Optional(
              Type.String({ maxLength: 50, description: 'Name of the shipment' }),
            ),
            providedEta: Type.Optional(
              Type.String({ format: 'date-time', description: 'ETA for the shipment' }),
            ),
            providedEtd: Type.Optional(
              Type.String({ format: 'date-time', description: 'ETD for the shipment' }),
            ),
            ruleIds: Type.Optional(
              Type.Array(
                Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                { maxItems: 10, description: 'Array of `ruleId`s to associate with the shipment' },
              ),
            ),
            segments: Type.Array(
              Type.Object(
                {
                  description: Type.Optional(
                    Type.String({ maxLength: 1000, description: 'Description of the segment' }),
                  ),
                  destination: Type.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Destination location of this segment',
                  }),
                  name: Type.Optional(
                    Type.String({ maxLength: 50, description: 'Name of the segment' }),
                  ),
                  origin: Type.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Origin location of this segment',
                  }),
                  providedEta: Type.Optional(
                    Type.String({ format: 'date-time', description: 'ETA for the segment' }),
                  ),
                  providedEtd: Type.Optional(
                    Type.String({ format: 'date-time', description: 'ETD for the segment' }),
                  ),
                  trackingId: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 50,
                      description: 'ID of the tracking device that produces data for this segment',
                    }),
                  ),
                  transportMode: Type.Union(
                    [
                      Type.Literal('car'),
                      Type.Literal('truck'),
                      Type.Literal('sea'),
                      Type.Literal('air'),
                      Type.Literal('undefined'),
                    ],
                    { description: 'Transport mode of the segment' },
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'A segment of a shipment.',
                  examples: [
                    {
                      description: 'From factory to port',
                      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      name: 'Truck transport',
                      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                  ],
                },
              ),
              {
                minItems: 1,
                maxItems: 20,
                description:
                  'Array of objects each defining the origin and destination of the segment',
              },
            ),
            subShipment: Type.Optional(
              Type.Boolean({
                description: 'Flag telling if shipment is a subShipment.',
                default: false,
              }),
            ),
          },
          {
            additionalProperties: false,
            description: 'Body for creating a shipment',
            examples: [
              {
                autoStart: true,
                description: 'A shipment consisting of four segments',
                name: 'From Portugal to Panama',
                ruleIds: [
                  '712dde2c-20e6-4903-82f1-0beb0dd9e4bd',
                  '6d1da24b-5187-42ab-9eb5-1e43c61b6bae',
                ],
                segments: [
                  {
                    description: 'From factory to port',
                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    name: 'Truck transport',
                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                  {
                    description: 'From port to another port',
                    destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                    name: 'Marine transport',
                    origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                    transportMode: 'sea',
                  },
                  {
                    description: 'From port to storage',
                    destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                    name: 'Truck transport',
                    origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                ],
                subShipment: false,
              },
            ],
          },
        ),
        Type.Object(
          {
            shipmentDeparture: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
              }),
            ),
            shipmentPlanId: Type.String({
              pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Shipment plan ID',
            }),
          },
          {
            additionalProperties: false,
            description: 'Create shipment from an existing shipment plan',
            examples: [
              {
                shipmentDeparture: '2020-10-23T11:40:01Z',
                shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
              },
            ],
          },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4',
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
  .get('/shipments/v4/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/shipments/v4/plans',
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
        name: Type.Optional(Type.String()),
        shipmentPlanId: Type.Optional(Type.String()),
        locationId: Type.Optional(Type.String()),
        createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
        createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        isSubShipment: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort: Type.Optional(
          Type.Union([
            Type.String({ pattern: '^(shipmentPlanId|name|createdAt):(asc|desc)$' }),
            Type.Array(Type.String({ pattern: '^(shipmentPlanId|name|createdAt):(asc|desc)$' })),
          ]),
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
    '/shipments/v4/plans',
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
            autoStart: Type.Optional(
              Type.Boolean({
                description:
                  'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                default: true,
              }),
            ),
            description: Type.Optional(
              Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
            ),
            name: Type.Optional(
              Type.String({ maxLength: 50, description: 'Name of the shipment' }),
            ),
            ruleIds: Type.Optional(
              Type.Array(
                Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                { maxItems: 10, description: 'Array of `ruleId`s to associate with the shipment' },
              ),
            ),
            segments: Type.Array(
              Type.Object(
                {
                  description: Type.Optional(
                    Type.String({ maxLength: 1000, description: 'Description of the segment' }),
                  ),
                  destination: Type.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Destination location of this segment',
                  }),
                  durationS: Type.Optional(
                    Type.Integer({ minimum: 0, description: 'Segment duration in seconds.' }),
                  ),
                  name: Type.Optional(
                    Type.String({ maxLength: 50, description: 'Name of the segment' }),
                  ),
                  origin: Type.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Origin location of this segment',
                  }),
                  trackingId: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 50,
                      description: 'ID of the tracking device that produces data for this segment',
                    }),
                  ),
                  transportMode: Type.Union(
                    [
                      Type.Literal('car'),
                      Type.Literal('truck'),
                      Type.Literal('sea'),
                      Type.Literal('air'),
                      Type.Literal('undefined'),
                    ],
                    { description: 'Transport mode of the segment' },
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'A segment of a shipment.',
                  examples: [
                    {
                      description: 'From factory to port',
                      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      durationS: 28800,
                      name: 'Truck transport',
                      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                  ],
                },
              ),
              {
                minItems: 1,
                maxItems: 20,
                description:
                  'Array of objects each defining the origin and destination of the segment',
              },
            ),
            subShipment: Type.Optional(
              Type.Boolean({
                description: 'Flag telling if shipment is a subShipment.',
                default: false,
              }),
            ),
          },
          {
            additionalProperties: false,
            examples: [
              {
                autoStart: true,
                description: 'A shipment consisting of four segments',
                name: 'From Portugal to Panama',
                segments: [
                  {
                    description: 'From factory to port',
                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    durationS: 10800,
                    name: 'Truck transport',
                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                  {
                    description: 'From port to another port',
                    destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                    durationS: 129600,
                    name: 'Marine transport',
                    origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                    transportMode: 'sea',
                  },
                  {
                    description: 'From port to storage',
                    destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                    durationS: 7200,
                    name: 'Truck transport',
                    origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                ],
                subShipment: false,
              },
            ],
          },
        ),
        Type.Object(
          {
            options: Type.Optional(
              Type.Object(
                {
                  calculateDurationsFrom: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('actuals'),
                        Type.Literal('providedEstimate'),
                        Type.Literal('calculatedEstimate'),
                      ],
                      {
                        description:
                          'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
                      },
                    ),
                  ),
                  copyTrackingIds: Type.Optional(
                    Type.Boolean({
                      description:
                        'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
                      default: false,
                    }),
                  ),
                },
                { description: 'Optional parameters for plan creation' },
              ),
            ),
            shipmentId: Type.String({
              pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Shipment ID',
            }),
          },
          {
            additionalProperties: false,
            examples: [
              {
                options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
                shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
              },
            ],
          },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4/plans',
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
  .get(
    '/shipments/v4/plans/:shipmentPlanId',
    tbValidator(
      'param',
      Type.Object({
        shipmentPlanId: Type.String({
          pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment plan ID',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4/plans/:shipmentPlanId',
    tbValidator(
      'param',
      Type.Object({
        shipmentPlanId: Type.String({
          pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment plan ID',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/plans/:shipmentPlanId',
    tbValidator(
      'param',
      Type.Object({
        shipmentPlanId: Type.String({
          pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment plan ID',
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          autoStart: Type.Optional(
            Type.Boolean({
              description:
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            }),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the shipment' })),
          ruleIds: Type.Optional(
            Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
              maxItems: 10,
              description: 'Array of `ruleId`s to associate with the shipment',
            }),
          ),
          subShipment: Type.Optional(
            Type.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
          ),
        },
        { additionalProperties: false, description: 'Body for updating a shipment plan' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/plans/:shipmentPlanId/:segmentPlanId',
    tbValidator(
      'param',
      Type.Object({
        shipmentPlanId: Type.String({
          pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment plan ID',
        }),
        segmentPlanId: Type.String({
          pattern: '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Segment plan ID',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/plans/:shipmentPlanId/:segmentPlanId',
    tbValidator(
      'param',
      Type.Object({
        shipmentPlanId: Type.String({
          pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment plan ID',
        }),
        segmentPlanId: Type.String({
          pattern: '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Segment plan ID',
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Description of the segment' }),
          ),
          durationS: Type.Optional(
            Type.Integer({ minimum: 0, description: 'Segment duration in seconds.' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
          trackingId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'ID of the tracking device that produces data for this segment',
            }),
          ),
          transportMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('car'),
                Type.Literal('truck'),
                Type.Literal('sea'),
                Type.Literal('air'),
                Type.Literal('undefined'),
              ],
              { description: 'Transport mode of the segment' },
            ),
          ),
        },
        {
          additionalProperties: false,
          description: 'A segment of a shipment plan.',
          examples: [
            {
              description: 'From factory to port',
              durationS: 3600,
              name: 'Truck transport',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shipments/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/shipments/v4/:shipmentId',
    tbValidator(
      'param',
      Type.Object({
        shipmentId: Type.String({
          pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment ID',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4/:shipmentId',
    tbValidator(
      'param',
      Type.Object({
        shipmentId: Type.String({
          pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment ID',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/:shipmentId',
    tbValidator(
      'param',
      Type.Object({
        shipmentId: Type.String({
          pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment ID',
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          autoStart: Type.Optional(
            Type.Boolean({
              description:
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            }),
          ),
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Description of the shipment' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the shipment' })),
          providedEta: Type.Optional(
            Type.String({ format: 'date-time', description: 'ETA for the shipment' }),
          ),
          providedEtd: Type.Optional(
            Type.String({ format: 'date-time', description: 'ETD for the shipment' }),
          ),
          ruleIds: Type.Optional(
            Type.Array(Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
              maxItems: 10,
              description: 'Array of `ruleId`s to associate with the shipment',
            }),
          ),
          segments: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  description: Type.Optional(
                    Type.String({ maxLength: 1000, description: 'Description of the segment' }),
                  ),
                  destination: Type.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Destination location of this segment',
                  }),
                  name: Type.Optional(
                    Type.String({ maxLength: 50, description: 'Name of the segment' }),
                  ),
                  origin: Type.String({
                    pattern:
                      '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                    description: 'Origin location of this segment',
                  }),
                  providedEta: Type.Optional(
                    Type.String({ format: 'date-time', description: 'ETA for the segment' }),
                  ),
                  providedEtd: Type.Optional(
                    Type.String({ format: 'date-time', description: 'ETD for the segment' }),
                  ),
                  trackingId: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 50,
                      description: 'ID of the tracking device that produces data for this segment',
                    }),
                  ),
                  transportMode: Type.Union(
                    [
                      Type.Literal('car'),
                      Type.Literal('truck'),
                      Type.Literal('sea'),
                      Type.Literal('air'),
                      Type.Literal('undefined'),
                    ],
                    { description: 'Transport mode of the segment' },
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'A segment of a shipment.',
                  examples: [
                    {
                      description: 'From factory to port',
                      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      name: 'Truck transport',
                      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                  ],
                },
              ),
              {
                minItems: 1,
                maxItems: 20,
                description:
                  'Array of objects each defining the origin and destination of the segment',
              },
            ),
          ),
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('ongoing'),
                Type.Literal('completed'),
                Type.Literal('cancelled'),
              ],
              { description: 'Status of the shipment' },
            ),
          ),
          subShipment: Type.Optional(
            Type.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
          ),
        },
        { additionalProperties: false, description: 'Body for updating a shipment' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/:shipmentId/:segmentId',
    tbValidator(
      'param',
      Type.Object({
        shipmentId: Type.String({
          pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment ID',
        }),
        segmentId: Type.String({
          pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Segment ID',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/:shipmentId/:segmentId',
    tbValidator(
      'param',
      Type.Object({
        shipmentId: Type.String({
          pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment ID',
        }),
        segmentId: Type.String({
          pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Segment ID',
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ maxLength: 1000, description: 'Description of the segment' }),
          ),
          name: Type.Optional(Type.String({ maxLength: 50, description: 'Name of the segment' })),
          providedEta: Type.Optional(
            Type.String({ format: 'date-time', description: 'ETA for the segment' }),
          ),
          providedEtd: Type.Optional(
            Type.String({ format: 'date-time', description: 'ETD for the segment' }),
          ),
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('pending'),
                Type.Literal('ongoing'),
                Type.Literal('completed'),
                Type.Literal('cancelled'),
              ],
              { description: 'Status of the segment' },
            ),
          ),
          trackingId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description: 'ID of the tracking device that produces data for the segment',
            }),
          ),
          transportMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('car'),
                Type.Literal('truck'),
                Type.Literal('sea'),
                Type.Literal('air'),
                Type.Literal('undefined'),
              ],
              { description: 'Transport mode of the segment' },
            ),
          ),
        },
        {
          additionalProperties: false,
          description: 'A segment of a shipment.',
          examples: [
            {
              description: 'From factory to port',
              name: 'Truck transport',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/:trackingId/segments',
    tbValidator(
      'param',
      Type.Object({
        trackingId: Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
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
        status: Type.Optional(
          Type.Union([
            Type.Literal('pending'),
            Type.Literal('ongoing'),
            Type.Literal('completed'),
            Type.Literal('cancelled'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
