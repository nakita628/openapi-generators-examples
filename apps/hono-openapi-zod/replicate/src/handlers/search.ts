import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SchemasSearchResponseSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    description:
      'Search for public models, collections, and docs using a text query.\n\nFor models, the response includes all model data, plus a new `metadata` object with the following fields:\n\n- `generated_description`: A longer and more detailed AI-generated description of the model\n- `tags`: An array of tags for the model\n- `score`: A score for the model\'s relevance to the search query\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  "https://api.replicate.com/v1/search?query=nano+banana"\n```\n\nNote: This search API is currently in beta and may change in future versions.\n',
    operationId: 'search',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              collections: [
                {
                  description: 'Models for editing and manipulating images',
                  models: ['google/nano-banana', 'stability-ai/stable-diffusion'],
                  name: 'Image Editing',
                  slug: 'image-editing',
                },
              ],
              models: [
                {
                  metadata: {
                    generated_description:
                      'Generate and edit images from text prompts and one or more input images. Combine multiple references via multi-image fusion to insert objects into new scenes, restyle environments, or blend visual styles. Apply natural-language edits such as object removal, background blur, pose changes, colorization, and style transfer, while maintaining character, object, and style consistency across a series. Support conversational, iterative workflows that follow multi-step instructions. Embed invisible SynthID watermarking for provenance on all generated or edited images.',
                    score: 1.3847375700706976,
                    tags: ['text-to-image', 'image-to-image', 'image-editing'],
                  },
                  model: {
                    cover_image_url:
                      'https://tjzk.replicate.delivery/models_models_featured_image/ed879e99-71b5-4689-bed3-e7305e35a28a/this.png',
                    default_example: null,
                    description: "Google's latest image editing model in Gemini 2.5",
                    github_url: null,
                    latest_version: {
                      cog_version: '0.16.7',
                      created_at: '2025-09-12T16:36:33.884779Z',
                      id: '56b8f5f774804fda8ffe63f01d3e2900f97609bd7ae976f50e595854110de200',
                      openapi_schema: {},
                    },
                    license_url: null,
                    name: 'nano-banana',
                    owner: 'google',
                    paper_url: null,
                    run_count: 4304274,
                    url: 'https://replicate.com/google/nano-banana',
                    visibility: 'public',
                  },
                },
              ],
              pages: [
                { href: '/docs/guides/image-editing', name: 'Getting started with image editing' },
              ],
              query: 'nano banana',
            },
            schema: resolver(SchemasSearchResponseSchema),
          },
        },
        description: 'Success',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                detail: z
                  .string()
                  .meta({ examples: ['Query parameter "query" is required'] })
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'Bad Request - Missing or invalid query parameter',
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                detail: z
                  .string()
                  .meta({ examples: ['Search service error'] })
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'Internal Server Error - Search service error',
      },
    },
    security: [],
    summary: 'Search models, collections, and docs (beta)',
  }),
  validator(
    'query',
    z.object({
      query: z.string().meta({ examples: ['nano banana'] }),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .default(20)
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
