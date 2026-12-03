import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const templatesHandler = new Hono().post(
  '/templates/:template-token/compile',
  describeRoute({
    description: 'Compile a PDF document from a specific template',
    operationId: 'compile',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Document Status URL': {
                value: {
                  documentStatusUrl:
                    'https://advicement-prod-api-calls.s3.eu-west-1.amazonaws.com/testRapid/rapid-simple-contract/cf7cb57b-62ac-499e-afa5-2a2a4abba593/output/progress.json?AWSAccessKeyId=ASIA2LMZZZXSNUODI76L&Expires=1626094954&Signature=cTUlDBYPqJr5iiRjlBpVp%2FzIvtc%3D&x-amz-security-token=IQoJb3JpZ2luX2VjEOz%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCWV1LXdlc3QtMSJHMEUCIQCZNyie%2B%2BOFdkfZELMvUgYaDi74N0AqRGcY7y30s7p80AIgFFa2obOH74FGOChjM9%2FT7Ggj4P2eGmJ1Ju0yz%2F0fSrgqmQII1f%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARACGgw3MTE2NzY1MTM3NjQiDHuCNCrlHUNf2eeGtirtAb%2FPdNk%2Ba42RNnmmN8spasfJ9JeaSZ13fmtSYPqBTVJ00Nj0LzBON3IbFfq12zdnEooNk1ovxMH4CDYZq%2B20MwoxN4IhqPGpIbTqqp8zeDck5YqmvotQs%2F7NpwJ3xphfbcCZgjwzdi2ZskYC5k42SFg64skQd66UyQuP8yQr0RGw4JHTYFWkkDvjWyBUiaJHQWGrrbtnjuTnmAwqMx86ltCasdjVC25DXdLR3WSxwhV%2BFlxC%2FXViLBiv%2FbH57zU85ZkEMDwUuVct5mJ8guQrXzmaOu%2F14VMufNHpNwjB8JWi2O6jc1UTDZ3rCHBjqaAbphG9YZfZZKljRDrJIedpodFkIMa25rVmXz4vPrUMH9nkpIq%2BwR9o3z9gVZx4MkPWQul9sOhcktmx%2FLywTqlDWw7F4GHfXw4nIe4B%2BdIjlvCqpR%2BRnTfQlTofenqoRvtbLoMnl4xwKZkeQHrvjGp8eRlasdSOsCJpjUi5LNOcs59qFoiXo51IC%2Fhx%2B7QmDBCIJ3gpnZxkACw%3D',
                },
              },
            },
            schema: resolver(v.partial(v.object({}))),
          },
        },
        description: 'Document Status URL Created',
      },
      '401': { description: 'Unauthorized' },
    },
    summary: 'Compile New Document PDF',
    tags: ['PDF Generation'],
  }),
  validator(
    'param',
    v.object({
      'template-token': v.pipe(v.string(), v.metadata({ examples: ['7a582350acb835ed'] })),
    }),
  ),
  validator(
    'query',
    v.partial(
      v.object({
        'doc-url-expires-in': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [3600] }),
        ),
        'latex-compiler': v.picklist(['pdflatex', 'lualatex']),
        'latex-runs ': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 3 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(3),
        ),
        'main-file-name': v.pipe(v.string(), v.metadata({ examples: ['inputFile.tex'] })),
        'doc-file-name': v.pipe(v.string(), v.metadata({ examples: ['brilliantDocument'] })),
      }),
    ),
  ),
  validator(
    'header',
    v.object({
      'content-type': v.pipe(
        v.optional(v.string(), 'application/json'),
        v.metadata({ examples: ['application/json'] }),
      ),
    }),
  ),
  validator('json', v.partial(v.object({}))),
  (c) => { throw new Error('Not implemented') },
)
