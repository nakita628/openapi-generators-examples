import { t, type UnwrapSchema } from 'elysia'

export const SegmentsModel = {
  getAccountSegmentsResponse200: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({
      data: t.Array(
        t.Object({ id: t.String(), name: t.String() }, { description: 'Segment details' }),
      ),
    }),
  ]),
  getAccountSegmentsResponse400: t.Intersect([
    t.Intersect([
      t.Object(
        { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
        {
          description:
            'The basic response containing the unique ID of the request and the response status',
        },
      ),
      t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
    ]),
    t.Object(
      {
        errors: t.Object(
          {
            fields: t.Optional(
              t.Record(t.String(), t.String(), {
                description: 'All input fields that seemed incorrect',
              }),
            ),
            parameters: t.Optional(
              t.Object(
                {
                  header: t.Optional(t.Record(t.String(), t.String())),
                  path: t.Optional(t.Record(t.String(), t.String())),
                  query: t.Optional(t.Record(t.String(), t.String())),
                },
                { description: 'All query-, header- and path- parameters that seemed incorrect' },
              ),
            ),
          },
          { description: 'Map that sums up all received values that seemed incorrect' },
        ),
      },
      { description: 'Specify the fields and/ or parameters that had errors' },
    ),
  ]),
  getAccountSegmentsResponse401: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  getAccountSegmentsResponse403: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  getAccountSegmentsResponse429: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  getAccountSegmentsResponse500: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  getUserSegmentsResponse200: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({
      data: t.Array(
        t.Object({ id: t.String(), name: t.String() }, { description: 'Segment details' }),
      ),
    }),
  ]),
  getUserSegmentsResponse400: t.Intersect([
    t.Intersect([
      t.Object(
        { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
        {
          description:
            'The basic response containing the unique ID of the request and the response status',
        },
      ),
      t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
    ]),
    t.Object(
      {
        errors: t.Object(
          {
            fields: t.Optional(
              t.Record(t.String(), t.String(), {
                description: 'All input fields that seemed incorrect',
              }),
            ),
            parameters: t.Optional(
              t.Object(
                {
                  header: t.Optional(t.Record(t.String(), t.String())),
                  path: t.Optional(t.Record(t.String(), t.String())),
                  query: t.Optional(t.Record(t.String(), t.String())),
                },
                { description: 'All query-, header- and path- parameters that seemed incorrect' },
              ),
            ),
          },
          { description: 'Map that sums up all received values that seemed incorrect' },
        ),
      },
      { description: 'Specify the fields and/ or parameters that had errors' },
    ),
  ]),
  getUserSegmentsResponse401: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  getUserSegmentsResponse403: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  getUserSegmentsResponse429: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
  getUserSegmentsResponse500: t.Intersect([
    t.Object(
      { meta: t.Object({ requestId: t.String(), status: t.Number() }) },
      {
        description:
          'The basic response containing the unique ID of the request and the response status',
      },
    ),
    t.Object({ message: t.String() }, { description: 'The message specifies what is done' }),
  ]),
} as const

export type SegmentsModel = {
  [k in keyof typeof SegmentsModel]: UnwrapSchema<(typeof SegmentsModel)[k]>
}
