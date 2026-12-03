import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  StringSchema,
  CriterionSchema,
  FindingTypeSchema,
  OrderBySchema,
  FindingStatisticsSortAttributeNameSchema,
} from '../components'

export const findingsHandler = new Hono()
  .post(
    '/findings/sample',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        findingTypes: Type.Optional(
          Type.Array(FindingTypeSchema, {
            description:
              "An array of finding types, one for each type of sample finding to create. To create a sample of every type of finding that Amazon Macie supports, don't include this array in your request.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/findings/statistics',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        findingCriteria: Type.Optional(
          Type.Object(
            {
              criterion: Type.Optional(
                Type.Intersect([
                  CriterionSchema,
                  Type.Any({
                    description:
                      'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
            },
          ),
        ),
        groupBy: Type.Union(
          [
            Type.Literal('resourcesAffected.s3Bucket.name'),
            Type.Literal('type'),
            Type.Literal('classificationDetails.jobId'),
            Type.Literal('severity.description'),
          ],
          {
            description:
              '<p>The finding property to use to group the query results. Valid values are:</p> <ul><li><p>classificationDetails.jobId - The unique identifier for the classification job that produced the finding.</p></li> <li><p>resourcesAffected.s3Bucket.name - The name of the S3 bucket that the finding applies to.</p></li> <li><p>severity.description - The severity level of the finding, such as High or Medium.</p></li> <li><p>type - The type of finding, such as Policy:IAMUser/S3BucketPublic and SensitiveData:S3Object/Personal.</p></li></ul>',
          },
        ),
        size: Type.Optional(
          Type.Integer({
            description: 'The maximum number of items to include in each page of the response.',
          }),
        ),
        sortCriteria: Type.Optional(
          Type.Object(
            {
              attributeName: Type.Optional(
                Type.Intersect([
                  FindingStatisticsSortAttributeNameSchema,
                  Type.Any({
                    description:
                      'The grouping to sort the results by. Valid values are: count, sort the results by the number of findings in each group of results; and, groupKey, sort the results by the name of each group of results.',
                  }),
                ]),
              ),
              orderBy: Type.Optional(
                Type.Intersect([
                  OrderBySchema,
                  Type.Any({
                    description:
                      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies criteria for sorting the results of a query that retrieves aggregated statistical data about findings.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/findings/describe',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        findingIds: Type.Array(StringSchema, {
          description:
            'An array of strings that lists the unique identifiers for the findings to retrieve. You can specify as many as 50 unique identifiers in this array.',
        }),
        sortCriteria: Type.Optional(
          Type.Object(
            {
              attributeName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
                  }),
                ]),
              ),
              orderBy: Type.Optional(
                Type.Intersect([
                  OrderBySchema,
                  Type.Any({
                    description:
                      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                  }),
                ]),
              ),
            },
            {
              description: 'Specifies criteria for sorting the results of a request for findings.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/findings/:findingId/reveal',
    tbValidator('param', Type.Object({ findingId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/findings/:findingId/reveal/availability',
    tbValidator('param', Type.Object({ findingId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/findings',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        findingCriteria: Type.Optional(
          Type.Object(
            {
              criterion: Type.Optional(
                Type.Intersect([
                  CriterionSchema,
                  Type.Any({
                    description:
                      'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
            },
          ),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            description: 'The maximum number of items to include in each page of the response.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              'The nextToken string that specifies which page of results to return in a paginated response.',
          }),
        ),
        sortCriteria: Type.Optional(
          Type.Object(
            {
              attributeName: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
                  }),
                ]),
              ),
              orderBy: Type.Optional(
                Type.Intersect([
                  OrderBySchema,
                  Type.Any({
                    description:
                      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                  }),
                ]),
              ),
            },
            {
              description: 'Specifies criteria for sorting the results of a request for findings.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
