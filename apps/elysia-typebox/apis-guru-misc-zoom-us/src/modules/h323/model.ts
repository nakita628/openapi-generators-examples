import { t, type UnwrapSchema } from 'elysia'

export const H323Model = {
  deviceListQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    page_number: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    next_page_token: t.Optional(t.String()),
  }),
  deviceListResponse200: t.Intersect(
    [
      t.Object(
        {
          next_page_token: t.Optional(
            t.String({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of pages returned for the request made.',
            }),
          ),
          page_number: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
              default: 1,
            }),
          ),
          page_size: t.Optional(
            t.Integer({
              maximum: 300,
              description: 'The number of records returned with a single API call.',
              default: 30,
            }),
          ),
          total_records: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total number of all the records available across pages.',
            }),
          ),
        },
        { description: 'Pagination Object.' },
      ),
      t.Object({
        devices: t.Optional(
          t.Array(
            t.Intersect([
              t.Object({ id: t.Optional(t.String({ description: 'Device ID.' })) }),
              t.Object(
                {
                  encryption: t.UnionEnum(['auto', 'yes', 'no'], {
                    description:
                      'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                    default: undefined,
                  }),
                  ip: t.String({ description: 'Device IP.' }),
                  name: t.String({ maxLength: 64, description: 'Device name.' }),
                  protocol: t.UnionEnum(['H.323', 'SIP'], {
                    description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
                    default: undefined,
                  }),
                },
                {
                  title: 'The H.323/SIP device object.',
                  description: 'The H.323/SIP device object.',
                },
              ),
            ]),
            { description: 'List of H.323/SIP Device objects.' },
          ),
        ),
      }),
    ],
    { title: 'H.323/SIP Device List', description: 'List of H.323/SIP Devices.' },
  ),
  deviceCreateBody: t.Object(
    {
      encryption: t.UnionEnum(['auto', 'yes', 'no'], {
        description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
        default: undefined,
      }),
      ip: t.String({ description: 'Device IP.' }),
      name: t.String({ maxLength: 64, description: 'Device name.' }),
      protocol: t.UnionEnum(['H.323', 'SIP'], {
        description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
        default: undefined,
      }),
    },
    { title: 'The H.323/SIP device object.', description: 'The H.323/SIP device object.' },
  ),
  deviceCreateResponse201: t.Intersect([
    t.Object({ id: t.Optional(t.String({ description: 'Device ID.' })) }),
    t.Object(
      {
        encryption: t.UnionEnum(['auto', 'yes', 'no'], {
          description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
          default: undefined,
        }),
        ip: t.String({ description: 'Device IP.' }),
        name: t.String({ maxLength: 64, description: 'Device name.' }),
        protocol: t.UnionEnum(['H.323', 'SIP'], {
          description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
          default: undefined,
        }),
      },
      { title: 'The H.323/SIP device object.', description: 'The H.323/SIP device object.' },
    ),
  ]),
  deviceDeleteParams: t.Object({ deviceId: t.String() }),
  deviceUpdateParams: t.Object({ deviceId: t.String() }),
  deviceUpdateBody: t.Object(
    {
      encryption: t.UnionEnum(['auto', 'yes', 'no'], {
        description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
        default: undefined,
      }),
      ip: t.String({ description: 'Device IP.' }),
      name: t.String({ maxLength: 64, description: 'Device name.' }),
      protocol: t.UnionEnum(['H.323', 'SIP'], {
        description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
        default: undefined,
      }),
    },
    { title: 'The H.323/SIP device object.', description: 'The H.323/SIP device object.' },
  ),
} as const

export type H323Model = { [k in keyof typeof H323Model]: UnwrapSchema<(typeof H323Model)[k]> }
