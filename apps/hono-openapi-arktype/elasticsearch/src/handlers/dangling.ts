import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesUuidSchema,
  DanglingIndicesListDanglingIndicesDanglingIndexSchema,
} from '../components'

export const danglingHandler = new Hono()
  .post(
    '/_dangling/:index_uuid',
    describeRoute({
      tags: ['indices'],
      summary: 'Import a dangling index',
      description:
        'If Elasticsearch encounters index data that is absent from the current cluster state, those indices are considered to be dangling.\nFor example, this can happen if you delete more than `cluster.indices.tombstones.size` indices while an Elasticsearch node is offline.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'dangling-indices-import-dangling-index',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(TypesAcknowledgedResponseBaseSchema),
              examples: {
                ImportDanglingIndexResponseExample1: {
                  description:
                    'A successful response from `POST /_dangling/zmM4e0JtBkeUjiHD-MihPQ?accept_data_loss=true`.\n',
                  value: '{\n  "acknowledged": true\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', type({ index_uuid: TypesUuidSchema })),
    validator(
      'query',
      type({
        'accept_data_loss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_dangling/:index_uuid',
    describeRoute({
      tags: ['indices'],
      summary: 'Delete a dangling index',
      description:
        'If Elasticsearch encounters index data that is absent from the current cluster state, those indices are considered to be dangling.\nFor example, this can happen if you delete more than `cluster.indices.tombstones.size` indices while an Elasticsearch node is offline.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'dangling-indices-delete-dangling-index',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', type({ index_uuid: TypesUuidSchema })),
    validator(
      'query',
      type({
        'accept_data_loss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_dangling',
    describeRoute({
      tags: ['indices'],
      summary: 'Get the dangling indices',
      description:
        'If Elasticsearch encounters index data that is absent from the current cluster state, those indices are considered to be dangling.\nFor example, this can happen if you delete more than `cluster.indices.tombstones.size` indices while an Elasticsearch node is offline.\n\nUse this API to list dangling indices, which you can then import or delete.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'dangling-indices-list-dangling-indices',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  dangling_indices: type(
                    DanglingIndicesListDanglingIndicesDanglingIndexSchema,
                  ).array(),
                }),
              ),
              examples: {
                ListDanglingIndicesResponseExample1: {
                  value:
                    '{\n  "dangling_indices": [\n   {\n    "index_name": "my-index-000001",\n    "index_uuid": "zmM4e0JtBkeUjiHD-MihPQ",\n    "creation_date_millis": 1589414451372,\n    "node_ids": [\n      "pL47UN3dAb2d5RCWP6lQ3e"\n    ]\n   }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
