import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const datasetHandler = new Hono()
  .get(
    '/:dataset/:version/fields',
    describeRoute({
      tags: ['metadata'],
      summary:
        'Provides the general information about the API and the list of fields that can be used to query the dataset.',
      description:
        "This GET API returns the list of all the searchable field names that are in the oa_citations. Please see the 'fields' attribute which returns an array of field names. Each field or a combination of fields can be searched using the syntax options shown below.",
      operationId: 'list-searchable-fields',
      responses: {
        '200': {
          description:
            'The dataset API for the given version is found and it is accessible to consume.',
          content: { 'application/json': { schema: resolver(v.string()) } },
        },
        '404': {
          description:
            'The combination of dataset name and version is not found in the system or it is not published yet to be consumed by public.',
          content: { 'application/json': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator('param', v.object({ dataset: v.string(), version: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:dataset/:version/records',
    describeRoute({
      tags: ['search'],
      summary: 'Provides search capability for the data set with the given search criteria.',
      description:
        "This API is based on Solr/Lucense Search. The data is indexed using SOLR. This GET API returns the list of all the searchable field names that are in the Solr Index. Please see the 'fields' attribute which returns an array of field names. Each field or a combination of fields can be searched using the Solr/Lucene Syntax. Please refer https://lucene.apache.org/core/3_6_2/queryparsersyntax.html#Overview for the query syntax. List of field names that are searchable can be determined using above GET api.",
      operationId: 'perform-search',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(v.array(v.record(v.string(), v.object({})))) },
          },
        },
        '404': { description: 'No matching record found for the given criteria.' },
      },
    }),
    validator(
      'param',
      v.object({
        version: v.optional(v.string(), 'v1'),
        dataset: v.optional(v.string(), 'oa_citations'),
      }),
    ),
    validator(
      'form',
      v.object({
        criteria: v.pipe(
          v.optional(v.string(), '*:*'),
          v.description(
            "Uses Lucene Query Syntax in the format of propertyName:value, propertyName:[num1 TO num2] and date range format: propertyName:[yyyyMMdd TO yyyyMMdd]. In the response please see the 'docs' element which has the list of record objects. Each record structure would consist of all the fields and their corresponding values.",
          ),
        ),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.description('Starting record number. Default value is 0.'),
          v.metadata({ default: 0 }),
        ),
        rows: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.description(
            "Specify number of rows to be returned. If you run the search with default values, in the response you will see 'numFound' attribute which will tell the number of records available in the dataset.",
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
