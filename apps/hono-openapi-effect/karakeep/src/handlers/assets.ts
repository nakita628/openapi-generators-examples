import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AssetIdSchema, UploadedAssetSchema, SignedAssetUrlSchema } from '../components'

export const assetsHandler = new Hono()
  .post(
    '/assets',
    describeRoute({
      operationId: 'uploadAsset',
      description:
        'Upload a binary file as a new asset. The uploaded asset can then be attached to a bookmark via the POST /bookmarks/{bookmarkId}/assets endpoint.',
      summary: 'Upload a new asset',
      tags: ['Assets'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'The asset was uploaded successfully. Returns metadata about the uploaded asset.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UploadedAssetSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({ description: 'File to be uploaded' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:assetId',
    describeRoute({
      operationId: 'getAsset',
      description:
        "Download an asset's binary content. The response Content-Type header is set based on the asset's MIME type.",
      summary: 'Get a single asset',
      tags: ['Assets'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description:
            "The asset's binary content. The Content-Type header reflects the asset's MIME type (e.g., image/png, application/pdf).",
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ assetId: AssetIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:assetId/signed-url',
    describeRoute({
      operationId: 'getAssetSignedUrl',
      description:
        'Generate a temporary signed URL that can be used to download an asset without sending an API key.',
      summary: 'Get a signed asset URL',
      tags: ['Assets'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'A temporary signed URL for downloading the asset and its expiration time.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SignedAssetUrlSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized — the Bearer token is missing, invalid, or expired.',
          content: {
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ assetId: AssetIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
