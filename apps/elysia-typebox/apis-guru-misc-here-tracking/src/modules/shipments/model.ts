import { t, type UnwrapSchema } from 'elysia'

export const ShipmentsModel = {
  getShipmentsV4Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
    pageToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    status: t.Optional(
      t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], { default: undefined }),
    ),
    startedBefore: t.Optional(t.Date()),
    startedAfter: t.Optional(t.Date()),
    endedBefore: t.Optional(t.Date()),
    endedAfter: t.Optional(t.Date()),
    name: t.Optional(t.String()),
    shipmentPlanId: t.Optional(
      t.String({
        pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment plan ID',
      }),
    ),
    shipmentId: t.Optional(t.String()),
    isSubShipment: t.Optional(t.Boolean()),
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    sort: t.Optional(
      t.Union([
        t.String({
          pattern:
            '^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$',
        }),
        t.Array(
          t.String({
            pattern:
              '^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$',
          }),
        ),
      ]),
    ),
  }),
  getShipmentsV4Headers: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  getShipmentsV4Response200: t.Object(
    {
      count: t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
      items: t.Array(
        t.Object(
          {
            autoStart: t.Boolean({
              description:
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            }),
            calculatedEta: t.Optional(t.Date({ description: 'Calculated  ETA for the shipment' })),
            calculatedEtd: t.Optional(t.Date({ description: 'Calculated ETD for the shipment' })),
            createdAt: t.Optional(
              t.Date({ description: 'Timestamp indicating when the shipment has been created' }),
            ),
            description: t.Optional(
              t.String({ maxLength: 1000, description: 'Description of the shipment' }),
            ),
            endedAt: t.Optional(
              t.Date({ description: 'Timestamp indicating when the shipment ended' }),
            ),
            name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
            providedEta: t.Optional(t.Date({ description: 'User provided ETA for the shipment' })),
            providedEtd: t.Optional(t.Date({ description: 'User provided ETD for the shipment' })),
            ruleIds: t.Optional(
              t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
                maxItems: 10,
                description: 'Array of `ruleId`s to associate with the shipment',
              }),
            ),
            segments: t.Array(
              t.Object(
                {
                  calculatedEta: t.Optional(
                    t.Date({ description: 'Calculated  ETA for the segment' }),
                  ),
                  calculatedEtd: t.Optional(
                    t.Date({ description: 'Calculated ETD for the segment' }),
                  ),
                  createdAt: t.Optional(
                    t.Date({ description: 'Timestamp indicating when this segment created' }),
                  ),
                  description: t.Optional(
                    t.String({ maxLength: 1000, description: 'Description of the segment' }),
                  ),
                  destination: t.Optional(
                    t.String({
                      pattern:
                        '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                      description: 'Destination location of this segment',
                    }),
                  ),
                  endedAt: t.Optional(
                    t.Date({ description: 'Timestamp indicating when this segment ended' }),
                  ),
                  name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
                  origin: t.Optional(
                    t.String({
                      pattern:
                        '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                      description: 'Origin location of this segment',
                    }),
                  ),
                  providedEta: t.Optional(
                    t.Date({ description: 'User provided ETA for the segment' }),
                  ),
                  providedEtd: t.Optional(
                    t.Date({ description: 'User provided ETD for the segment' }),
                  ),
                  segmentId: t.Optional(
                    t.String({
                      pattern:
                        '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                      description: 'Segment ID',
                    }),
                  ),
                  startedAt: t.Optional(
                    t.Date({ description: 'Timestamp indicating when this segment started' }),
                  ),
                  status: t.Optional(
                    t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
                      description: 'Status of the segment',
                      default: undefined,
                    }),
                  ),
                  trackingId: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 50,
                      description:
                        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                    }),
                  ),
                  transportMode: t.Optional(
                    t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
                      description: 'Transport mode of the segment',
                      default: undefined,
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  example: {
                    description: 'From factory to port',
                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    endedAt: '2020-05-27T11:40:01Z',
                    name: 'Truck transport',
                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                    segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                    startedAt: '2020-05-27T11:40:01Z',
                    status: 'pending',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                  description: 'Segment details',
                },
              ),
              { description: 'Array containing the segment details' },
            ),
            shipmentId: t.String({
              pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Shipment ID',
            }),
            shipmentPlanId: t.Optional(
              t.String({
                pattern:
                  '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: "A shipment plan's id that the shipment was generated from.",
              }),
            ),
            startedAt: t.Optional(
              t.Date({ description: 'Timestamp indicating when the shipment started' }),
            ),
            status: t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
              description: 'Status of the shipment',
              default: undefined,
            }),
            subShipment: t.Optional(
              t.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
            ),
          },
          {
            additionalProperties: false,
            example: {
              autoStart: true,
              description: 'A shipment consisting of one segment',
              name: 'From Portugal to Panama',
              ruleIds: [
                '712dde2c-20e6-4903-82f1-0beb0dd9e4bd',
                '6d1da24b-5187-42ab-9eb5-1e43c61b6bae',
              ],
              segments: [
                {
                  description: 'From factory to port',
                  destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                  endedAt: '2020-05-27T11:40:01Z',
                  name: 'Truck transport',
                  origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                  segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                  startedAt: '2020-05-27T11:40:01Z',
                  status: 'pending',
                  trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                  transportMode: 'truck',
                },
              ],
              shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
              shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a',
              status: 'pending',
              subShipment: false,
            },
            description: 'Shipment details',
          },
        ),
      ),
      limit: t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of items as specified in request',
      }),
      nextPageToken: t.Optional(
        t.String({ description: 'Token to fetch the next page (if exists)' }),
      ),
      total: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Total number of shipments for query',
        }),
      ),
    },
    {
      additionalProperties: false,
      example: {
        count: 1,
        items: [
          {
            autoStart: true,
            description: 'A shipment consisting of one segment',
            name: 'From Portugal to Panama',
            segments: [
              {
                description: 'From factory to port',
                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                endedAt: '2020-05-27T11:40:01Z',
                name: 'Truck transport',
                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                startedAt: '2020-05-27T11:40:01Z',
                status: 'pending',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                transportMode: 'truck',
              },
            ],
            shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
            status: 'pending',
            subShipment: false,
          },
        ],
        limit: 100,
      },
    },
  ),
  getShipmentsV4Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postShipmentsV4Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  postShipmentsV4Headers: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  postShipmentsV4Body: t.Union([
    t.Object(
      {
        autoStart: t.Optional(
          t.Boolean({
            description:
              'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            default: true,
          }),
        ),
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'Description of the shipment' }),
        ),
        name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
        providedEta: t.Optional(t.Date({ description: 'ETA for the shipment' })),
        providedEtd: t.Optional(t.Date({ description: 'ETD for the shipment' })),
        ruleIds: t.Optional(
          t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
            maxItems: 10,
            description: 'Array of `ruleId`s to associate with the shipment',
          }),
        ),
        segments: t.Array(
          t.Object(
            {
              description: t.Optional(
                t.String({ maxLength: 1000, description: 'Description of the segment' }),
              ),
              destination: t.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Destination location of this segment',
              }),
              name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
              origin: t.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Origin location of this segment',
              }),
              providedEta: t.Optional(t.Date({ description: 'ETA for the segment' })),
              providedEtd: t.Optional(t.Date({ description: 'ETD for the segment' })),
              trackingId: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'ID of the tracking device that produces data for this segment',
                }),
              ),
              transportMode: t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
                description: 'Transport mode of the segment',
                default: undefined,
              }),
            },
            {
              additionalProperties: false,
              example: {
                description: 'From factory to port',
                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                name: 'Truck transport',
                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                transportMode: 'truck',
              },
              description: 'A segment of a shipment.',
            },
          ),
          {
            minItems: 1,
            maxItems: 20,
            description: 'Array of objects each defining the origin and destination of the segment',
          },
        ),
        subShipment: t.Optional(
          t.Boolean({ description: 'Flag telling if shipment is a subShipment.', default: false }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          autoStart: true,
          description: 'A shipment consisting of four segments',
          name: 'From Portugal to Panama',
          ruleIds: ['712dde2c-20e6-4903-82f1-0beb0dd9e4bd', '6d1da24b-5187-42ab-9eb5-1e43c61b6bae'],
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
        title: 'From new',
        description: 'Body for creating a shipment',
      },
    ),
    t.Object(
      {
        shipmentDeparture: t.Optional(
          t.Date({
            description:
              'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
          }),
        ),
        shipmentPlanId: t.String({
          pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment plan ID',
        }),
      },
      {
        additionalProperties: false,
        example: {
          shipmentDeparture: '2020-10-23T11:40:01Z',
          shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
        },
        title: 'From existing',
        description: 'Create shipment from an existing shipment plan',
      },
    ),
  ]),
  postShipmentsV4Response201: t.Object(
    {
      shipmentId: t.String({
        pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment ID',
      }),
    },
    {
      additionalProperties: false,
      example: { shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001' },
    },
  ),
  postShipmentsV4Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postShipmentsV4Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postShipmentsV4Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postShipmentsV4Response404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShipmentsV4Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  deleteShipmentsV4Headers: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
    'x-confirm': t.Literal('true'),
  }),
  deleteShipmentsV4Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShipmentsV4Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShipmentsV4Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getShipmentsV4PlansQuery: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
    pageToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    name: t.Optional(t.String()),
    shipmentPlanId: t.Optional(t.String()),
    locationId: t.Optional(t.String()),
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    isSubShipment: t.Optional(t.Boolean()),
    sort: t.Optional(
      t.Union([
        t.String({ pattern: '^(shipmentPlanId|name|createdAt):(asc|desc)$' }),
        t.Array(t.String({ pattern: '^(shipmentPlanId|name|createdAt):(asc|desc)$' })),
      ]),
    ),
  }),
  getShipmentsV4PlansHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getShipmentsV4PlansResponse200: t.Object(
    {
      count: t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
      items: t.Array(
        t.Object(
          {
            autoStart: t.Optional(
              t.Boolean({
                description:
                  'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                default: true,
              }),
            ),
            createdAt: t.Optional(
              t.Date({
                description: 'Timestamp indicating when the shipment plan has been created',
              }),
            ),
            description: t.Optional(
              t.String({ maxLength: 1000, description: 'Description of the shipment' }),
            ),
            name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
            ruleIds: t.Optional(
              t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
                maxItems: 10,
                description: 'Array of `ruleId`s to associate with the shipment',
              }),
            ),
            segments: t.Array(
              t.Object(
                {
                  description: t.Optional(
                    t.String({ maxLength: 1000, description: 'Description of the segment' }),
                  ),
                  destination: t.Optional(
                    t.String({
                      pattern:
                        '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                      description: 'Destination location of this segment',
                    }),
                  ),
                  durationS: t.Optional(
                    t.Integer({
                      minimum: 0,
                      maximum: 9007199254740991,
                      description: 'Segment duration in seconds.',
                    }),
                  ),
                  name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
                  origin: t.Optional(
                    t.String({
                      pattern:
                        '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                      description: 'Origin location of this segment',
                    }),
                  ),
                  segmentPlanId: t.Optional(
                    t.String({
                      pattern:
                        '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                      description: 'Segment plan ID',
                    }),
                  ),
                  trackingId: t.Optional(
                    t.String({
                      minLength: 1,
                      maxLength: 50,
                      description:
                        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                    }),
                  ),
                  transportMode: t.Optional(
                    t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
                      description: 'Transport mode of the segment',
                      default: undefined,
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  example: {
                    description: 'From factory to port',
                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    durationS: 28800,
                    name: 'Truck transport',
                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                    segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                  description: 'Segment plan details',
                },
              ),
              {
                minItems: 1,
                maxItems: 20,
                description:
                  'Array of objects each defining the origin and destination of the segment',
              },
            ),
            shipmentPlanId: t.String({
              pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Shipment plan ID',
            }),
            subShipment: t.Optional(
              t.Boolean({
                description: 'Flag telling if shipment is a subShipment.',
                default: false,
              }),
            ),
          },
          {
            additionalProperties: false,
            example: {
              autoStart: true,
              createdAt: '2020-05-27T11:40:01Z',
              description: 'A shipment consisting of four segments',
              name: 'From Portugal to Panama',
              ruleIds: [
                '49716c18-9858-40bb-842a-15bf2ed02c64',
                'ccc540b3-b2c8-4914-b00f-de518cb56e75',
              ],
              segments: [
                {
                  description: 'From factory to port',
                  destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                  durationS: 10800,
                  name: 'Truck transport',
                  origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                  segmentPlanId: 'e19cec4f-445e-41d0-9f0e-d1304ea707d1',
                  trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                  transportMode: 'truck',
                },
                {
                  description: 'From port to another port',
                  destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                  durationS: 129600,
                  name: 'Marine transport',
                  origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                  segmentPlanId: '6c668d6b-1eeb-46c2-ba12-31265c346c04',
                  trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                  transportMode: 'sea',
                },
                {
                  description: 'From port to storage',
                  destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                  durationS: 7200,
                  name: 'Truck transport',
                  origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                  segmentPlanId: 'b331cc64-0c83-4347-8a08-bf984675832f',
                  trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                  transportMode: 'truck',
                },
              ],
              shipmentPlanId: 'SHPP-730b08fe-ec44-4e6f-b2b0-1d3cc264981c',
              subShipment: false,
            },
          },
        ),
      ),
      limit: t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of items as specified in request',
      }),
      nextPageToken: t.Optional(
        t.String({ description: 'Token to fetch the next page (if exists)' }),
      ),
      total: t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Total count of matching results',
      }),
    },
    { additionalProperties: false },
  ),
  getShipmentsV4PlansResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4PlansResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4PlansResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postShipmentsV4PlansQuery: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  postShipmentsV4PlansHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postShipmentsV4PlansBody: t.Union([
    t.Object(
      {
        autoStart: t.Optional(
          t.Boolean({
            description:
              'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            default: true,
          }),
        ),
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'Description of the shipment' }),
        ),
        name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
        ruleIds: t.Optional(
          t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
            maxItems: 10,
            description: 'Array of `ruleId`s to associate with the shipment',
          }),
        ),
        segments: t.Array(
          t.Object(
            {
              description: t.Optional(
                t.String({ maxLength: 1000, description: 'Description of the segment' }),
              ),
              destination: t.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Destination location of this segment',
              }),
              durationS: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 9007199254740991,
                  description: 'Segment duration in seconds.',
                }),
              ),
              name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
              origin: t.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Origin location of this segment',
              }),
              trackingId: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'ID of the tracking device that produces data for this segment',
                }),
              ),
              transportMode: t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
                description: 'Transport mode of the segment',
                default: undefined,
              }),
            },
            {
              additionalProperties: false,
              example: {
                description: 'From factory to port',
                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                durationS: 28800,
                name: 'Truck transport',
                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                transportMode: 'truck',
              },
              description: 'A segment of a shipment.',
            },
          ),
          {
            minItems: 1,
            maxItems: 20,
            description: 'Array of objects each defining the origin and destination of the segment',
          },
        ),
        subShipment: t.Optional(
          t.Boolean({ description: 'Flag telling if shipment is a subShipment.', default: false }),
        ),
      },
      {
        additionalProperties: false,
        example: {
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
        title: 'From new',
      },
    ),
    t.Object(
      {
        options: t.Optional(
          t.Object(
            {
              calculateDurationsFrom: t.Optional(
                t.UnionEnum(['actuals', 'providedEstimate', 'calculatedEstimate'], {
                  description:
                    'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
                  default: undefined,
                }),
              ),
              copyTrackingIds: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
                  default: false,
                }),
              ),
            },
            { description: 'Optional parameters for plan creation' },
          ),
        ),
        shipmentId: t.String({
          pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Shipment ID',
        }),
      },
      {
        additionalProperties: false,
        example: {
          options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
          shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
        },
        title: 'From existing',
      },
    ),
  ]),
  postShipmentsV4PlansResponse201: t.Object(
    {
      shipmentPlanId: t.String({
        pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment plan ID',
      }),
    },
    {
      additionalProperties: false,
      example: { shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a' },
    },
  ),
  postShipmentsV4PlansResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postShipmentsV4PlansResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postShipmentsV4PlansResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postShipmentsV4PlansResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShipmentsV4PlansQuery: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  deleteShipmentsV4PlansHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
    'x-confirm': t.Literal('true'),
  }),
  deleteShipmentsV4PlansResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShipmentsV4PlansResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShipmentsV4PlansResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4PlansByShipmentPlanIdParams: t.Object({
    shipmentPlanId: t.String({
      pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment plan ID',
    }),
  }),
  getShipmentsV4PlansByShipmentPlanIdResponse200: t.Object(
    {
      autoStart: t.Optional(
        t.Boolean({
          description:
            'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          default: true,
        }),
      ),
      createdAt: t.Optional(
        t.Date({ description: 'Timestamp indicating when the shipment plan has been created' }),
      ),
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Description of the shipment' }),
      ),
      name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
      ruleIds: t.Optional(
        t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
          maxItems: 10,
          description: 'Array of `ruleId`s to associate with the shipment',
        }),
      ),
      segments: t.Array(
        t.Object(
          {
            description: t.Optional(
              t.String({ maxLength: 1000, description: 'Description of the segment' }),
            ),
            destination: t.Optional(
              t.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Destination location of this segment',
              }),
            ),
            durationS: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 9007199254740991,
                description: 'Segment duration in seconds.',
              }),
            ),
            name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
            origin: t.Optional(
              t.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Origin location of this segment',
              }),
            ),
            segmentPlanId: t.Optional(
              t.String({
                pattern:
                  '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Segment plan ID',
              }),
            ),
            trackingId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              }),
            ),
            transportMode: t.Optional(
              t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
                description: 'Transport mode of the segment',
                default: undefined,
              }),
            ),
          },
          {
            additionalProperties: false,
            example: {
              description: 'From factory to port',
              destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
              durationS: 28800,
              name: 'Truck transport',
              origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
              segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
            description: 'Segment plan details',
          },
        ),
        {
          minItems: 1,
          maxItems: 20,
          description: 'Array of objects each defining the origin and destination of the segment',
        },
      ),
      shipmentPlanId: t.String({
        pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment plan ID',
      }),
      subShipment: t.Optional(
        t.Boolean({ description: 'Flag telling if shipment is a subShipment.', default: false }),
      ),
    },
    {
      additionalProperties: false,
      example: {
        autoStart: true,
        createdAt: '2020-05-27T11:40:01Z',
        description: 'A shipment consisting of four segments',
        name: 'From Portugal to Panama',
        ruleIds: ['49716c18-9858-40bb-842a-15bf2ed02c64', 'ccc540b3-b2c8-4914-b00f-de518cb56e75'],
        segments: [
          {
            description: 'From factory to port',
            destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
            durationS: 10800,
            name: 'Truck transport',
            origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
            segmentPlanId: 'e19cec4f-445e-41d0-9f0e-d1304ea707d1',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            transportMode: 'truck',
          },
          {
            description: 'From port to another port',
            destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
            durationS: 129600,
            name: 'Marine transport',
            origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
            segmentPlanId: '6c668d6b-1eeb-46c2-ba12-31265c346c04',
            trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
            transportMode: 'sea',
          },
          {
            description: 'From port to storage',
            destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
            durationS: 7200,
            name: 'Truck transport',
            origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
            segmentPlanId: 'b331cc64-0c83-4347-8a08-bf984675832f',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            transportMode: 'truck',
          },
        ],
        shipmentPlanId: 'SHPP-730b08fe-ec44-4e6f-b2b0-1d3cc264981c',
        subShipment: false,
      },
    },
  ),
  getShipmentsV4PlansByShipmentPlanIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4PlansByShipmentPlanIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4PlansByShipmentPlanIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4PlansByShipmentPlanIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShipmentsV4PlansByShipmentPlanIdParams: t.Object({
    shipmentPlanId: t.String({
      pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment plan ID',
    }),
  }),
  deleteShipmentsV4PlansByShipmentPlanIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShipmentsV4PlansByShipmentPlanIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShipmentsV4PlansByShipmentPlanIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShipmentsV4PlansByShipmentPlanIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4PlansByShipmentPlanIdParams: t.Object({
    shipmentPlanId: t.String({
      pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment plan ID',
    }),
  }),
  patchShipmentsV4PlansByShipmentPlanIdBody: t.Object(
    {
      autoStart: t.Optional(
        t.Boolean({
          description:
            'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        }),
      ),
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Description of the shipment' }),
      ),
      name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
      ruleIds: t.Optional(
        t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
          maxItems: 10,
          description: 'Array of `ruleId`s to associate with the shipment',
        }),
      ),
      subShipment: t.Optional(
        t.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
      ),
    },
    { additionalProperties: false, description: 'Body for updating a shipment plan' },
  ),
  patchShipmentsV4PlansByShipmentPlanIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4PlansByShipmentPlanIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4PlansByShipmentPlanIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4PlansByShipmentPlanIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdParams: t.Object({
    shipmentPlanId: t.String({
      pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment plan ID',
    }),
    segmentPlanId: t.String({
      pattern: '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Segment plan ID',
    }),
  }),
  getShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse200: t.Object(
    {
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Description of the segment' }),
      ),
      destination: t.Optional(
        t.String({
          pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Destination location of this segment',
        }),
      ),
      durationS: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Segment duration in seconds.',
        }),
      ),
      name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
      origin: t.Optional(
        t.String({
          pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Origin location of this segment',
        }),
      ),
      segmentPlanId: t.Optional(
        t.String({
          pattern: '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Segment plan ID',
        }),
      ),
      trackingId: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      ),
      transportMode: t.Optional(
        t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
          description: 'Transport mode of the segment',
          default: undefined,
        }),
      ),
    },
    {
      additionalProperties: false,
      example: {
        description: 'From factory to port',
        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
        durationS: 28800,
        name: 'Truck transport',
        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
        segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
        transportMode: 'truck',
      },
      description: 'Segment plan details',
    },
  ),
  getShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdParams: t.Object({
    shipmentPlanId: t.String({
      pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment plan ID',
    }),
    segmentPlanId: t.String({
      pattern: '^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Segment plan ID',
    }),
  }),
  patchShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdBody: t.Object(
    {
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Description of the segment' }),
      ),
      durationS: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Segment duration in seconds.',
        }),
      ),
      name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
      trackingId: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 50,
          description: 'ID of the tracking device that produces data for this segment',
        }),
      ),
      transportMode: t.Optional(
        t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
          description: 'Transport mode of the segment',
          default: undefined,
        }),
      ),
    },
    {
      additionalProperties: false,
      example: {
        description: 'From factory to port',
        durationS: 3600,
        name: 'Truck transport',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
        transportMode: 'truck',
      },
      description: 'A segment of a shipment plan.',
    },
  ),
  patchShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4VersionResponse200: t.Unknown(),
  getShipmentsV4ByShipmentIdParams: t.Object({
    shipmentId: t.String({
      pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment ID',
    }),
  }),
  getShipmentsV4ByShipmentIdResponse200: t.Object(
    {
      autoStart: t.Boolean({
        description:
          'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
      }),
      calculatedEta: t.Optional(t.Date({ description: 'Calculated  ETA for the shipment' })),
      calculatedEtd: t.Optional(t.Date({ description: 'Calculated ETD for the shipment' })),
      createdAt: t.Optional(
        t.Date({ description: 'Timestamp indicating when the shipment has been created' }),
      ),
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Description of the shipment' }),
      ),
      endedAt: t.Optional(t.Date({ description: 'Timestamp indicating when the shipment ended' })),
      name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
      providedEta: t.Optional(t.Date({ description: 'User provided ETA for the shipment' })),
      providedEtd: t.Optional(t.Date({ description: 'User provided ETD for the shipment' })),
      ruleIds: t.Optional(
        t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
          maxItems: 10,
          description: 'Array of `ruleId`s to associate with the shipment',
        }),
      ),
      segments: t.Array(
        t.Object(
          {
            calculatedEta: t.Optional(t.Date({ description: 'Calculated  ETA for the segment' })),
            calculatedEtd: t.Optional(t.Date({ description: 'Calculated ETD for the segment' })),
            createdAt: t.Optional(
              t.Date({ description: 'Timestamp indicating when this segment created' }),
            ),
            description: t.Optional(
              t.String({ maxLength: 1000, description: 'Description of the segment' }),
            ),
            destination: t.Optional(
              t.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Destination location of this segment',
              }),
            ),
            endedAt: t.Optional(
              t.Date({ description: 'Timestamp indicating when this segment ended' }),
            ),
            name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
            origin: t.Optional(
              t.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Origin location of this segment',
              }),
            ),
            providedEta: t.Optional(t.Date({ description: 'User provided ETA for the segment' })),
            providedEtd: t.Optional(t.Date({ description: 'User provided ETD for the segment' })),
            segmentId: t.Optional(
              t.String({
                pattern:
                  '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Segment ID',
              }),
            ),
            startedAt: t.Optional(
              t.Date({ description: 'Timestamp indicating when this segment started' }),
            ),
            status: t.Optional(
              t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
                description: 'Status of the segment',
                default: undefined,
              }),
            ),
            trackingId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
            ),
            transportMode: t.Optional(
              t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
                description: 'Transport mode of the segment',
                default: undefined,
              }),
            ),
          },
          {
            additionalProperties: false,
            example: {
              description: 'From factory to port',
              destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
              endedAt: '2020-05-27T11:40:01Z',
              name: 'Truck transport',
              origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
              segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
              startedAt: '2020-05-27T11:40:01Z',
              status: 'pending',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
            description: 'Segment details',
          },
        ),
        { description: 'Array containing the segment details' },
      ),
      shipmentId: t.String({
        pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Shipment ID',
      }),
      shipmentPlanId: t.Optional(
        t.String({
          pattern: '^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: "A shipment plan's id that the shipment was generated from.",
        }),
      ),
      startedAt: t.Optional(
        t.Date({ description: 'Timestamp indicating when the shipment started' }),
      ),
      status: t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
        description: 'Status of the shipment',
        default: undefined,
      }),
      subShipment: t.Optional(
        t.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
      ),
    },
    {
      additionalProperties: false,
      example: {
        autoStart: true,
        description: 'A shipment consisting of one segment',
        name: 'From Portugal to Panama',
        ruleIds: ['712dde2c-20e6-4903-82f1-0beb0dd9e4bd', '6d1da24b-5187-42ab-9eb5-1e43c61b6bae'],
        segments: [
          {
            description: 'From factory to port',
            destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
            endedAt: '2020-05-27T11:40:01Z',
            name: 'Truck transport',
            origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
            segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
            startedAt: '2020-05-27T11:40:01Z',
            status: 'pending',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            transportMode: 'truck',
          },
        ],
        shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
        shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a',
        status: 'pending',
        subShipment: false,
      },
      description: 'Shipment details',
    },
  ),
  getShipmentsV4ByShipmentIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4ByShipmentIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4ByShipmentIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4ByShipmentIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShipmentsV4ByShipmentIdParams: t.Object({
    shipmentId: t.String({
      pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment ID',
    }),
  }),
  deleteShipmentsV4ByShipmentIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShipmentsV4ByShipmentIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShipmentsV4ByShipmentIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteShipmentsV4ByShipmentIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4ByShipmentIdParams: t.Object({
    shipmentId: t.String({
      pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment ID',
    }),
  }),
  patchShipmentsV4ByShipmentIdBody: t.Object(
    {
      autoStart: t.Optional(
        t.Boolean({
          description:
            'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        }),
      ),
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Description of the shipment' }),
      ),
      name: t.Optional(t.String({ maxLength: 50, description: 'Name of the shipment' })),
      providedEta: t.Optional(t.Date({ description: 'ETA for the shipment' })),
      providedEtd: t.Optional(t.Date({ description: 'ETD for the shipment' })),
      ruleIds: t.Optional(
        t.Array(t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }), {
          maxItems: 10,
          description: 'Array of `ruleId`s to associate with the shipment',
        }),
      ),
      segments: t.Optional(
        t.Array(
          t.Object(
            {
              description: t.Optional(
                t.String({ maxLength: 1000, description: 'Description of the segment' }),
              ),
              destination: t.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Destination location of this segment',
              }),
              name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
              origin: t.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Origin location of this segment',
              }),
              providedEta: t.Optional(t.Date({ description: 'ETA for the segment' })),
              providedEtd: t.Optional(t.Date({ description: 'ETD for the segment' })),
              trackingId: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'ID of the tracking device that produces data for this segment',
                }),
              ),
              transportMode: t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
                description: 'Transport mode of the segment',
                default: undefined,
              }),
            },
            {
              additionalProperties: false,
              example: {
                description: 'From factory to port',
                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                name: 'Truck transport',
                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                transportMode: 'truck',
              },
              description: 'A segment of a shipment.',
            },
          ),
          {
            minItems: 1,
            maxItems: 20,
            description: 'Array of objects each defining the origin and destination of the segment',
          },
        ),
      ),
      status: t.Optional(
        t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
          description: 'Status of the shipment',
          default: undefined,
        }),
      ),
      subShipment: t.Optional(
        t.Boolean({ description: 'Flag telling if shipment is a subShipment.' }),
      ),
    },
    { additionalProperties: false, description: 'Body for updating a shipment' },
  ),
  patchShipmentsV4ByShipmentIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4ByShipmentIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4ByShipmentIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4ByShipmentIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4ByShipmentIdBySegmentIdParams: t.Object({
    shipmentId: t.String({
      pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment ID',
    }),
    segmentId: t.String({
      pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Segment ID',
    }),
  }),
  getShipmentsV4ByShipmentIdBySegmentIdResponse200: t.Object(
    {
      calculatedEta: t.Optional(t.Date({ description: 'Calculated  ETA for the segment' })),
      calculatedEtd: t.Optional(t.Date({ description: 'Calculated ETD for the segment' })),
      createdAt: t.Optional(
        t.Date({ description: 'Timestamp indicating when this segment created' }),
      ),
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Description of the segment' }),
      ),
      destination: t.Optional(
        t.String({
          pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Destination location of this segment',
        }),
      ),
      endedAt: t.Optional(t.Date({ description: 'Timestamp indicating when this segment ended' })),
      name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
      origin: t.Optional(
        t.String({
          pattern: '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Origin location of this segment',
        }),
      ),
      providedEta: t.Optional(t.Date({ description: 'User provided ETA for the segment' })),
      providedEtd: t.Optional(t.Date({ description: 'User provided ETD for the segment' })),
      segmentId: t.Optional(
        t.String({
          pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
          description: 'Segment ID',
        }),
      ),
      startedAt: t.Optional(
        t.Date({ description: 'Timestamp indicating when this segment started' }),
      ),
      status: t.Optional(
        t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
          description: 'Status of the segment',
          default: undefined,
        }),
      ),
      trackingId: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        }),
      ),
      transportMode: t.Optional(
        t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
          description: 'Transport mode of the segment',
          default: undefined,
        }),
      ),
    },
    {
      additionalProperties: false,
      example: {
        description: 'From factory to port',
        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
        endedAt: '2020-05-27T11:40:01Z',
        name: 'Truck transport',
        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
        segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
        startedAt: '2020-05-27T11:40:01Z',
        status: 'pending',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
        transportMode: 'truck',
      },
      description: 'Segment details',
    },
  ),
  getShipmentsV4ByShipmentIdBySegmentIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4ByShipmentIdBySegmentIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4ByShipmentIdBySegmentIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4ByShipmentIdBySegmentIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4ByShipmentIdBySegmentIdParams: t.Object({
    shipmentId: t.String({
      pattern: '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Shipment ID',
    }),
    segmentId: t.String({
      pattern: '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Segment ID',
    }),
  }),
  patchShipmentsV4ByShipmentIdBySegmentIdBody: t.Object(
    {
      description: t.Optional(
        t.String({ maxLength: 1000, description: 'Description of the segment' }),
      ),
      name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
      providedEta: t.Optional(t.Date({ description: 'ETA for the segment' })),
      providedEtd: t.Optional(t.Date({ description: 'ETD for the segment' })),
      status: t.Optional(
        t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
          description: 'Status of the segment',
          default: undefined,
        }),
      ),
      trackingId: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 50,
          description: 'ID of the tracking device that produces data for the segment',
        }),
      ),
      transportMode: t.Optional(
        t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
          description: 'Transport mode of the segment',
          default: undefined,
        }),
      ),
    },
    {
      additionalProperties: false,
      example: {
        description: 'From factory to port',
        name: 'Truck transport',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
        transportMode: 'truck',
      },
      description: 'A segment of a shipment.',
    },
  ),
  patchShipmentsV4ByShipmentIdBySegmentIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4ByShipmentIdBySegmentIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4ByShipmentIdBySegmentIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchShipmentsV4ByShipmentIdBySegmentIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4ByShipmentIdSegmentsParams: t.Object({
    shipmentId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
  }),
  getShipmentsV4ByShipmentIdSegmentsQuery: t.Object({
    pageToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    status: t.Optional(
      t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], { default: undefined }),
    ),
  }),
  getShipmentsV4ByShipmentIdSegmentsResponse200: t.Object({
    count: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
    ),
    items: t.Optional(
      t.Array(
        t.Object(
          {
            calculatedEta: t.Optional(t.Date({ description: 'Calculated  ETA for the segment' })),
            calculatedEtd: t.Optional(t.Date({ description: 'Calculated ETD for the segment' })),
            createdAt: t.Optional(
              t.Date({ description: 'Timestamp indicating when this segment created' }),
            ),
            description: t.Optional(
              t.String({ maxLength: 1000, description: 'Description of the segment' }),
            ),
            destination: t.Optional(
              t.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Destination location of this segment',
              }),
            ),
            endedAt: t.Optional(
              t.Date({ description: 'Timestamp indicating when this segment ended' }),
            ),
            name: t.Optional(t.String({ maxLength: 50, description: 'Name of the segment' })),
            origin: t.Optional(
              t.String({
                pattern:
                  '^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Origin location of this segment',
              }),
            ),
            providedEta: t.Optional(t.Date({ description: 'User provided ETA for the segment' })),
            providedEtd: t.Optional(t.Date({ description: 'User provided ETD for the segment' })),
            segmentId: t.Optional(
              t.String({
                pattern:
                  '^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Segment ID',
              }),
            ),
            shipmentId: t.Optional(
              t.String({
                pattern:
                  '^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                description: 'Shipment ID',
              }),
            ),
            startedAt: t.Optional(
              t.Date({ description: 'Timestamp indicating when this segment started' }),
            ),
            status: t.Optional(
              t.UnionEnum(['pending', 'ongoing', 'completed', 'cancelled'], {
                description: 'Status of the segment',
                default: undefined,
              }),
            ),
            trackingId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
            ),
            transportMode: t.Optional(
              t.UnionEnum(['car', 'truck', 'sea', 'air', 'undefined'], {
                description: 'Transport mode of the segment',
                default: undefined,
              }),
            ),
          },
          { description: 'Segment details with shipmentId' },
        ),
      ),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of items as specified in request',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to fetch the next page (if exists)' }),
    ),
  }),
  getShipmentsV4ByShipmentIdSegmentsResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4ByShipmentIdSegmentsResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getShipmentsV4ByShipmentIdSegmentsResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
} as const

export type ShipmentsModel = {
  [k in keyof typeof ShipmentsModel]: UnwrapSchema<(typeof ShipmentsModel)[k]>
}
