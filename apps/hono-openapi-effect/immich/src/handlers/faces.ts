import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AssetFaceCreateDtoSchema,
  AssetFaceDeleteDtoSchema,
  AssetFaceResponseDtoSchema,
  FaceDtoSchema,
  PersonResponseDtoSchema,
} from '../components'

export const facesHandler = new Hono()
  .get(
    '/faces',
    describeRoute({
      description: 'Retrieve all faces belonging to an asset.',
      operationId: 'getFaces',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AssetFaceResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve faces for asset',
      tags: ['Faces'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces',
    describeRoute({
      description:
        'Create a new face that has not been discovered by facial recognition. The content of the bounding box is considered a face.',
      operationId: 'createFace',
      responses: { '201': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a face',
      tags: ['Faces'],
    }),
    validator('json', Schema.toStandardSchemaV1(AssetFaceCreateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/faces/:id',
    describeRoute({
      description:
        'Re-assign the face provided in the body to the person identified by the id in the path parameter.',
      operationId: 'reassignFacesById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PersonResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Re-assign a face to another person',
      tags: ['Faces'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FaceDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/faces/:id',
    describeRoute({
      description: 'Delete a face identified by the id. Optionally can be force deleted.',
      operationId: 'deleteFace',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete a face',
      tags: ['Faces'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AssetFaceDeleteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
