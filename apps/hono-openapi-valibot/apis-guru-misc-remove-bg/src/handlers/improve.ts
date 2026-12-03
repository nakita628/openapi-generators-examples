import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AuthFailedSchema,
  ImprovementProgramJsonSchema,
  ImprovementProgramJsonResponseSchema,
  RateLimitSchema,
} from '../components'

export const improveHandler = new Hono().post(
  '/improve',
  describeRoute({
    description:
      'Submit an image to the remove.bg Improvement program\n* Contribute an image that remove.bg is currently not able to remove the background from properly\n* Help us make remove.bg better\n* Get better results for similiar images in the future\n\nNotes:\n  * By submitting images through the API you agree to the <a target="_blank" rel="noopener" href="/ipc">Improvement Program Conditions</a>\n  * File size: up to 12MB\n  * up to 100 files per day. <br> Higher Rate Limits are available for Enterprise customers <a href="/support/contact?subject=Improvement+Program+Rate+Limit">upon request</a>.\n\nRequires either an API Key to be provided in the `X-API-Key` request header or an OAuth 2.0 access token to be provided in the `Authorization` request header.\n\nPlease note that submissions are used on a best-effort basis and the extent of expected improvement varies depending on many factors, including the number of provided images, their complexity and visual similarity. Improvements usually take several weeks to become effective.\n',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(ImprovementProgramJsonResponseSchema) } },
        description: 'Image submitted',
      },
      '400': {
        content: {
          '*/*': {
            schema: resolver(
              v.partial(
                v.object({
                  errors: v.array(
                    v.partial(
                      v.object({
                        title: v.pipe(
                          v.string(),
                          v.description('Error message'),
                          v.metadata({ examples: ['File too large'] }),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Error: Invalid parameters or input file unprocessable',
      },
      '403': {
        content: { '*/*': { schema: resolver(AuthFailedSchema) } },
        description: 'Error: Authentication failed',
      },
      '429': {
        content: { '*/*': { schema: resolver(RateLimitSchema) } },
        description: 'Error: Rate limit exceeded',
      },
    },
    tags: ['Improvement Program'],
  }),
  validator('json', ImprovementProgramJsonSchema),
  validator('form', ImprovementProgramJsonSchema),
  (c) => { throw new Error('Not implemented') },
)
