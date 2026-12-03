import { t, type UnwrapSchema } from 'elysia'
import { DepartmentSchema } from '../../components/schemas'

export const DepartmentsModel = {
  getDepartmentsQuery: t.Object({
    limit: t.Optional(t.Number({ format: 'integer', minimum: 1, maximum: 500, default: 100 })),
    page_token: t.Optional(
      t.String({
        format: 'byte',
        example:
          'MjAyNi0wMS0wMVQwOToxMzoxNS40MDZaN2RhNTFjZGY0LTZiYjctNDRkNi04OWU1LTc2OWEzZGYxZDc5ZA',
        description:
          'Cursor for the next page. \nUsed for pagination when the total number of results exceeds the maximum number per page.\n\nTo get the next page of results, make a new request and set `page_token` to the `next_page_token` value returned in the previous response.\nOmit this parameter to fetch the first page.\n:::note\nIf there are no more results to fetch, `next_page_token` is not returned in the response.\n:::',
      }),
    ),
  }),
  getDepartmentsHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  getDepartmentsResponse200: t.Object({
    departments: t.Array(DepartmentSchema),
    next_page_token: t.Optional(
      t.String({
        description: 'Token to fetch the next page.\n\nOmitted when there are no more results.',
      }),
    ),
  }),
  createDepartmentHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  createDepartmentBody: t.Object({
    name: t.String({ maxLength: 100, description: 'The name of the department.' }),
  }),
  createDepartmentResponse201: t.Object({
    id: t.String({ format: 'uuid', description: 'The ID of the created department.' }),
  }),
  getDepartmentParams: t.Object({
    department_id: t.String({ format: 'uuid', example: '9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c' }),
  }),
  getDepartmentHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  deleteDepartmentParams: t.Object({
    department_id: t.String({ format: 'uuid', example: '9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c' }),
  }),
  deleteDepartmentHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  updateDepartmentParams: t.Object({
    department_id: t.String({ format: 'uuid', example: '9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c' }),
  }),
  updateDepartmentHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  updateDepartmentBody: t.Object({
    name: t.String({ maxLength: 100, description: 'The new name for the department.' }),
  }),
} as const

export type DepartmentsModel = {
  [k in keyof typeof DepartmentsModel]: UnwrapSchema<(typeof DepartmentsModel)[k]>
}
