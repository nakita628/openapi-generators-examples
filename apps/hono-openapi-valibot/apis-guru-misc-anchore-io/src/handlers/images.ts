import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AnchoreImageListSchema,
  ApiErrorResponseSchema,
  ContentFilesResponseSchema,
  ContentJAVAPackageResponseSchema,
  ContentMalwareResponseSchema,
  ContentPackageResponseSchema,
  DeleteImageResponseSchema,
  DeleteImageResponseListSchema,
  FileContentSearchListSchema,
  ImageAnalysisRequestSchema,
  MetadataResponseSchema,
  PolicyEvaluationListSchema,
  RetrievedFileListSchema,
  SecretSearchListSchema,
  VulnerabilityResponseSchema,
} from '../components'

export const imagesHandler = new Hono()
  .get(
    '/images',
    describeRoute({
      description: 'List all images visible to the user',
      operationId: 'list_images',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnchoreImageListSchema) } },
          description: 'successful operation',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'List all visible images',
      tags: ['Images'],
    }),
    validator(
      'query',
      v.object({
        history: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fulltag: v.optional(v.string()),
        image_status: v.optional(v.picklist(['all', 'active', 'deleting']), 'active'),
        analysis_status: v.optional(
          v.picklist(['not_analyzed', 'analyzed', 'analyzing', 'analysis_failed']),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/images',
    describeRoute({
      description: 'Creates a new analysis task that is executed asynchronously',
      operationId: 'add_image',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnchoreImageListSchema) } },
          description: 'Successfully added image to analysis queue',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Submit a new image for analysis by the engine',
      tags: ['Images'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          autosubscribe: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    validator('json', ImageAnalysisRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/images',
    describeRoute({
      description: 'Delete analysis for image digests in the list asynchronously',
      operationId: 'delete_images_async',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeleteImageResponseListSchema) } },
          description: 'successful operation',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Bulk mark images for deletion',
      tags: ['Images'],
    }),
    validator(
      'query',
      v.object({
        imageDigests: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId',
    describeRoute({
      operationId: 'get_image_by_imageId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnchoreImageListSchema) } },
          description: 'Image lookup success',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      summary: 'Lookup image by docker imageId',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageId: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/images/by_id/:imageId',
    describeRoute({
      operationId: 'delete_image_by_imageId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeleteImageResponseSchema) } },
          description: 'Image deletion success',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      summary: 'Delete image by docker imageId',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/check',
    describeRoute({
      description: 'Get the policy evaluation for the given image',
      operationId: 'get_image_policy_check_by_imageId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PolicyEvaluationListSchema) } },
          description: 'Policy evaluation success',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Check policy evaluation status for image',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageId: v.string() })),
    validator(
      'query',
      v.object({
        policyId: v.optional(v.string()),
        tag: v.string(),
        detail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        history: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/content',
    describeRoute({
      operationId: 'list_image_content_by_imageid',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'Content of specified type from the image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      summary: 'List image content types',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageId: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/content/files',
    describeRoute({
      operationId: 'get_image_content_by_type_imageId_files',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContentFilesResponseSchema) } },
          description: 'Content of specified type from the image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      summary: 'Get the content of an image by type files',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageId: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/content/java',
    describeRoute({
      operationId: 'get_image_content_by_type_imageId_javapackage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContentJAVAPackageResponseSchema) } },
          description: 'Content of specified type from the image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      summary: 'Get the content of an image by type java',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageId: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/content/:ctype',
    describeRoute({
      operationId: 'get_image_content_by_type_imageId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContentPackageResponseSchema) } },
          description: 'Content of specified type from the image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      summary: 'Get the content of an image by type',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageId: v.string(), ctype: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/vuln',
    describeRoute({
      operationId: 'get_image_vulnerability_types_by_imageId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(v.picklist(['all', 'os', 'non-os']))) },
          },
          description: 'Vulnerability listing for the image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Get vulnerability types',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageId: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/by_id/:imageId/vuln/:vtype',
    describeRoute({
      operationId: 'get_image_vulnerabilities_by_type_imageId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VulnerabilityResponseSchema) } },
          description: 'Vulnerability listing for the image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Get vulnerabilities by type',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageId: v.string(), vtype: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest',
    describeRoute({
      operationId: 'get_image',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AnchoreImageListSchema) } },
          description: 'Image lookup success',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      summary: 'Get image metadata',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageDigest: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/images/:imageDigest',
    describeRoute({
      operationId: 'delete_image',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeleteImageResponseSchema) } },
          description: 'Image deletion success',
        },
      },
      summary: 'Delete an image analysis',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageDigest: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/artifacts/file_content_search',
    describeRoute({
      operationId: 'list_file_content_search_results',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileContentSearchListSchema) } },
          description: 'List of file metadata objects',
        },
        '404': { description: 'Image not found in this service' },
      },
      summary: 'Return a list of analyzer artifacts of the specified type',
    }),
    validator('param', v.object({ imageDigest: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/artifacts/retrieved_files',
    describeRoute({
      operationId: 'list_retrieved_files',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RetrievedFileListSchema) } },
          description: 'List of file metadata objects',
        },
        '404': { description: 'Image not found in this service' },
      },
      summary: 'Return a list of analyzer artifacts of the specified type',
    }),
    validator('param', v.object({ imageDigest: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/artifacts/secret_search',
    describeRoute({
      operationId: 'list_secret_search_results',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SecretSearchListSchema) } },
          description: 'List of file metadata objects',
        },
        '404': { description: 'Image not found in this service' },
      },
      summary: 'Return a list of analyzer artifacts of the specified type',
    }),
    validator('param', v.object({ imageDigest: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/check',
    describeRoute({
      description: 'Get the policy evaluation for the given image',
      operationId: 'get_image_policy_check',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PolicyEvaluationListSchema) } },
          description: 'Policy evaluation success',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Check policy evaluation status for image',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageDigest: v.string() })),
    validator(
      'query',
      v.object({
        policyId: v.optional(v.string()),
        tag: v.string(),
        detail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        history: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        interactive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/content',
    describeRoute({
      operationId: 'list_image_content',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'Content listing for the image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'List image content types',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageDigest: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/content/files',
    describeRoute({
      operationId: 'get_image_content_by_type_files',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContentFilesResponseSchema) } },
          description: 'Content of specified type from the image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      summary: 'Get the content of an image by type files',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageDigest: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/content/java',
    describeRoute({
      operationId: 'get_image_content_by_type_javapackage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContentJAVAPackageResponseSchema) } },
          description: 'Content of specified type from the image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      summary: 'Get the content of an image by type java',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageDigest: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/content/malware',
    describeRoute({
      operationId: 'get_image_content_by_type_malware',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContentMalwareResponseSchema) } },
          description: 'Content of specified type from the image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      summary: 'Get the content of an image by type malware',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageDigest: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/content/:ctype',
    describeRoute({
      operationId: 'get_image_content_by_type',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContentPackageResponseSchema) } },
          description: 'Content of specified type from the image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      summary: 'Get the content of an image by type',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageDigest: v.string(), ctype: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/metadata',
    describeRoute({
      operationId: 'list_image_metadata',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'Metadata listing for the image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'List image metadata types',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageDigest: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/metadata/:mtype',
    describeRoute({
      operationId: 'get_image_metadata_by_type',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetadataResponseSchema) } },
          description: 'Metadata of specified type from the image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      summary: 'Get the metadata of an image by type',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageDigest: v.string(), mtype: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/sboms/native',
    describeRoute({
      operationId: 'get_image_sbom_native',
      responses: {
        '200': {
          content: { 'application/gzip': { schema: resolver(v.file()) } },
          description: 'Image lookup success',
        },
        '500': {
          content: { 'application/gzip': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal error',
        },
      },
      summary: 'Get image sbom in the native Anchore format',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageDigest: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/vuln',
    describeRoute({
      operationId: 'get_image_vulnerability_types',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(v.picklist(['all', 'os', 'non-os']))) },
          },
          description: 'Vulnerability listing for the image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Get vulnerability types',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageDigest: v.string() })),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/images/:imageDigest/vuln/:vtype',
    describeRoute({
      operationId: 'get_image_vulnerabilities_by_type',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VulnerabilityResponseSchema) } },
          description: 'Vulnerability listing for the image',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
          description: 'Internal Error',
        },
      },
      summary: 'Get vulnerabilities by type',
      tags: ['Images'],
    }),
    validator('param', v.object({ imageDigest: v.string(), vtype: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          force_refresh: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          vendor_only: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-anchore-account': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
