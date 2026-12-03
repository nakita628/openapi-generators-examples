import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoClickStreamHitListPageSchema,
  ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
  ApiCoreDtoDatapointsDatapointSchema,
  ApiCoreDtoDatapointsMultipleDestinationItemSchema,
  ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
  ApiCoreDtoDatapointsUniqueDestinationItemSchema,
  ApiCoreDtoDatapointsUrlByLanguageItemSchema,
  ApiCoreDtoDatapointsUrlByNationItemSchema,
  ApiCoreRequestsDatapointsBatchSchema,
  ApiCoreRequestsDeleteBatchSchema,
  ApiCoreRequestsGenericTextPatchSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
} from '../components'

export const datapointsHandler = new Hono()
  .get(
    '/datapoints',
    describeRoute({
      deprecated: false,
      operationId: 'DataPoints_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
              ),
            },
            'text/json': {
              schema: resolver(
                ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'List of all the datapoints associated to the user',
      tags: ['DataPoints'],
    }),
    validator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        type: z.enum(['tp', 'tl']).exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        onlyFavorites: z.stringbool().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datapoints',
    describeRoute({
      deprecated: false,
      operationId: 'DataPoints_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'application/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Create a datapoint',
      tags: ['DataPoints'],
    }),
    validator('json', ApiCoreDtoDatapointsDatapointSchema),
    validator(
      'form',
      z.object({
        creationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        encodeIp: z.stringbool().exactOptional(),
        fifthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fifthConversionName: z.string().exactOptional(),
        firstConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        firstConversionName: z.string().exactOptional(),
        fourthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fourthConversionName: z.string().exactOptional(),
        groupId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        groupName: z.string().exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        isPublic: z.stringbool().exactOptional(),
        isSecured: z.stringbool().exactOptional(),
        lightTracking: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        preferred: z.stringbool().exactOptional(),
        redirectOnly: z.stringbool().exactOptional(),
        secondConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        secondConversionName: z.string().exactOptional(),
        status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                datapoints: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .exactOptional(),
                groups: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .exactOptional(),
                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        thirdConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        thirdConversionName: z.string().exactOptional(),
        title: z.string().exactOptional(),
        trackingCode: z.string().exactOptional(),
        type: z.enum(['TrackingLink', 'TrackingPixel']).exactOptional(),
        typeTL: z
          .object({
            appendQuery: z.stringbool().exactOptional(),
            browserDestinationItem:
              ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema.exactOptional(),
            destinationMode: z
              .enum([
                'Simple',
                'RandomDestination',
                'DestinationByLanguage',
                'SpilloverDestination',
                'DynamicUrl',
                'BrowserDestination',
                'DestinationByNation',
                'UniqueDestination',
                'SequentialDestination',
                'WeightedDestination',
              ])
              .exactOptional(),
            domainId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            encodeUrl: z.stringbool().exactOptional(),
            expirationClicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            expirationDate: z
              .string()
              .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
              .exactOptional(),
            firstUrl: z.string().exactOptional(),
            goDomainId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            hideUrl: z.stringbool().exactOptional(),
            hideUrlTitle: z.string().exactOptional(),
            isABTest: z.stringbool().exactOptional(),
            password: z.string().exactOptional(),
            pauseAfterClicksExpiration: z.stringbool().exactOptional(),
            pauseAfterDateExpiration: z.stringbool().exactOptional(),
            randomDestinationItems: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
              )
              .exactOptional(),
            redirectType: z.enum(['PermanentRedirect', 'TemporaryRedirect']).exactOptional(),
            referrerClean: z.enum(['None', 'Clean', 'Myself']).exactOptional(),
            scripts: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    name: z.string().exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            sequentialDestinationItems: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
              )
              .exactOptional(),
            spilloverDestinationItems: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
              )
              .exactOptional(),
            uniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema.exactOptional(),
            url: z.string().exactOptional(),
            urlAfterClicksExpiration: z.string().exactOptional(),
            urlAfterDateExpiration: z.string().exactOptional(),
            urlsByLanguage: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
              )
              .exactOptional(),
            urlsByNation: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
              )
              .exactOptional(),
            weightedDestinationItems: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    url: z.string().exactOptional(),
                    weight: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
          })
          .exactOptional(),
        typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.exactOptional(),
        writePermited: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datapoints/aggregated',
    describeRoute({
      deprecated: false,
      operationId: 'DataPoints_GetStatisticsAggregatedSingle',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreDtoAggregatedAggregatedResultSchema) },
            'text/json': { schema: resolver(ApiCoreDtoAggregatedAggregatedResultSchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve statistics about this customer for a timeframe by groups',
      tags: ['DataPoints'],
    }),
    validator(
      'query',
      z.object({
        timeFrame: z.enum([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        type: z.enum(['tp', 'tl']).exactOptional(),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        hourly: z.stringbool().exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tag: z.string().exactOptional(),
        favourite: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datapoints/aggregated/list',
    describeRoute({
      deprecated: false,
      operationId: 'DataPoints_GetStatisticsAllList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary:
        'Retrieve statistics about all datapoints of this customer for a timeframe grouped by some temporal entity (day/week/month)',
      tags: ['DataPoints'],
    }),
    validator(
      'query',
      z.object({
        type: z.enum(['tp', 'tl']),
        timeFrame: z.enum([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tag: z.string().exactOptional(),
        favourite: z.stringbool().exactOptional(),
        groupBy: z.enum(['week', 'month']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/datapoints/batch',
    describeRoute({
      deprecated: false,
      operationId: 'DataPoints_BatchPut',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
              ),
            },
            'text/json': {
              schema: resolver(
                ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Create multiple datapoints',
      tags: ['DataPoints'],
    }),
    validator('json', ApiCoreRequestsDatapointsBatchSchema),
    validator(
      'form',
      z.object({
        List: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                creationDate: z
                  .string()
                  .meta({
                    description: ' (A date in "YmdHis" format)',
                    examples: ['20120203120530'],
                  })
                  .exactOptional(),
                encodeIp: z.stringbool().exactOptional(),
                fifthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                fifthConversionName: z.string().exactOptional(),
                firstConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                firstConversionName: z.string().exactOptional(),
                fourthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                fourthConversionName: z.string().exactOptional(),
                groupId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                groupName: z.string().exactOptional(),
                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                isPublic: z.stringbool().exactOptional(),
                isSecured: z.stringbool().exactOptional(),
                lightTracking: z.stringbool().exactOptional(),
                name: z.string().exactOptional(),
                notes: z.string().exactOptional(),
                preferred: z.stringbool().exactOptional(),
                redirectOnly: z.stringbool().exactOptional(),
                secondConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                secondConversionName: z.string().exactOptional(),
                status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
                tags: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        datapoints: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.coerce.bigint().pipe(z.int64())),
                          )
                          .exactOptional(),
                        groups: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.coerce.bigint().pipe(z.int64())),
                          )
                          .exactOptional(),
                        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                        name: z.string().exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
                thirdConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                thirdConversionName: z.string().exactOptional(),
                title: z.string().exactOptional(),
                trackingCode: z.string().exactOptional(),
                type: z.enum(['TrackingLink', 'TrackingPixel']).exactOptional(),
                typeTL: z
                  .object({
                    appendQuery: z.stringbool().exactOptional(),
                    browserDestinationItem:
                      ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema.exactOptional(),
                    destinationMode: z
                      .enum([
                        'Simple',
                        'RandomDestination',
                        'DestinationByLanguage',
                        'SpilloverDestination',
                        'DynamicUrl',
                        'BrowserDestination',
                        'DestinationByNation',
                        'UniqueDestination',
                        'SequentialDestination',
                        'WeightedDestination',
                      ])
                      .exactOptional(),
                    domainId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    encodeUrl: z.stringbool().exactOptional(),
                    expirationClicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    expirationDate: z
                      .string()
                      .meta({
                        description: ' (A date in "YmdHis" format)',
                        examples: ['20120203120530'],
                      })
                      .exactOptional(),
                    firstUrl: z.string().exactOptional(),
                    goDomainId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    hideUrl: z.stringbool().exactOptional(),
                    hideUrlTitle: z.string().exactOptional(),
                    isABTest: z.stringbool().exactOptional(),
                    password: z.string().exactOptional(),
                    pauseAfterClicksExpiration: z.stringbool().exactOptional(),
                    pauseAfterDateExpiration: z.stringbool().exactOptional(),
                    randomDestinationItems: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                      )
                      .exactOptional(),
                    redirectType: z
                      .enum(['PermanentRedirect', 'TemporaryRedirect'])
                      .exactOptional(),
                    referrerClean: z.enum(['None', 'Clean', 'Myself']).exactOptional(),
                    scripts: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.object({
                            id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                            name: z.string().exactOptional(),
                          }),
                        ),
                      )
                      .exactOptional(),
                    sequentialDestinationItems: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                      )
                      .exactOptional(),
                    spilloverDestinationItems: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                      )
                      .exactOptional(),
                    uniqueDestinationItem:
                      ApiCoreDtoDatapointsUniqueDestinationItemSchema.exactOptional(),
                    url: z.string().exactOptional(),
                    urlAfterClicksExpiration: z.string().exactOptional(),
                    urlAfterDateExpiration: z.string().exactOptional(),
                    urlsByLanguage: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
                      )
                      .exactOptional(),
                    urlsByNation: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
                      )
                      .exactOptional(),
                    weightedDestinationItems: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.object({
                            url: z.string().exactOptional(),
                            weight: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.int32(),
                              )
                              .exactOptional(),
                          }),
                        ),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.exactOptional(),
                writePermited: z.stringbool().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datapoints/batch',
    describeRoute({
      deprecated: false,
      operationId: 'DataPoints_BatchPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
              ),
            },
            'text/json': {
              schema: resolver(
                ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Update multiple datapoints',
      tags: ['DataPoints'],
    }),
    validator('json', ApiCoreRequestsDatapointsBatchSchema),
    validator(
      'form',
      z.object({
        List: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                creationDate: z
                  .string()
                  .meta({
                    description: ' (A date in "YmdHis" format)',
                    examples: ['20120203120530'],
                  })
                  .exactOptional(),
                encodeIp: z.stringbool().exactOptional(),
                fifthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                fifthConversionName: z.string().exactOptional(),
                firstConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                firstConversionName: z.string().exactOptional(),
                fourthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                fourthConversionName: z.string().exactOptional(),
                groupId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                groupName: z.string().exactOptional(),
                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                isPublic: z.stringbool().exactOptional(),
                isSecured: z.stringbool().exactOptional(),
                lightTracking: z.stringbool().exactOptional(),
                name: z.string().exactOptional(),
                notes: z.string().exactOptional(),
                preferred: z.stringbool().exactOptional(),
                redirectOnly: z.stringbool().exactOptional(),
                secondConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                secondConversionName: z.string().exactOptional(),
                status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
                tags: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        datapoints: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.coerce.bigint().pipe(z.int64())),
                          )
                          .exactOptional(),
                        groups: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.coerce.bigint().pipe(z.int64())),
                          )
                          .exactOptional(),
                        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                        name: z.string().exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
                thirdConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                thirdConversionName: z.string().exactOptional(),
                title: z.string().exactOptional(),
                trackingCode: z.string().exactOptional(),
                type: z.enum(['TrackingLink', 'TrackingPixel']).exactOptional(),
                typeTL: z
                  .object({
                    appendQuery: z.stringbool().exactOptional(),
                    browserDestinationItem:
                      ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema.exactOptional(),
                    destinationMode: z
                      .enum([
                        'Simple',
                        'RandomDestination',
                        'DestinationByLanguage',
                        'SpilloverDestination',
                        'DynamicUrl',
                        'BrowserDestination',
                        'DestinationByNation',
                        'UniqueDestination',
                        'SequentialDestination',
                        'WeightedDestination',
                      ])
                      .exactOptional(),
                    domainId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    encodeUrl: z.stringbool().exactOptional(),
                    expirationClicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    expirationDate: z
                      .string()
                      .meta({
                        description: ' (A date in "YmdHis" format)',
                        examples: ['20120203120530'],
                      })
                      .exactOptional(),
                    firstUrl: z.string().exactOptional(),
                    goDomainId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    hideUrl: z.stringbool().exactOptional(),
                    hideUrlTitle: z.string().exactOptional(),
                    isABTest: z.stringbool().exactOptional(),
                    password: z.string().exactOptional(),
                    pauseAfterClicksExpiration: z.stringbool().exactOptional(),
                    pauseAfterDateExpiration: z.stringbool().exactOptional(),
                    randomDestinationItems: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                      )
                      .exactOptional(),
                    redirectType: z
                      .enum(['PermanentRedirect', 'TemporaryRedirect'])
                      .exactOptional(),
                    referrerClean: z.enum(['None', 'Clean', 'Myself']).exactOptional(),
                    scripts: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.object({
                            id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                            name: z.string().exactOptional(),
                          }),
                        ),
                      )
                      .exactOptional(),
                    sequentialDestinationItems: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                      )
                      .exactOptional(),
                    spilloverDestinationItems: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
                      )
                      .exactOptional(),
                    uniqueDestinationItem:
                      ApiCoreDtoDatapointsUniqueDestinationItemSchema.exactOptional(),
                    url: z.string().exactOptional(),
                    urlAfterClicksExpiration: z.string().exactOptional(),
                    urlAfterDateExpiration: z.string().exactOptional(),
                    urlsByLanguage: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
                      )
                      .exactOptional(),
                    urlsByNation: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
                      )
                      .exactOptional(),
                    weightedDestinationItems: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.object({
                            url: z.string().exactOptional(),
                            weight: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.int32(),
                              )
                              .exactOptional(),
                          }),
                        ),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.exactOptional(),
                writePermited: z.stringbool().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datapoints/batch',
    describeRoute({
      deprecated: false,
      operationId: 'DataPoints_BatchDelete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
              ),
            },
            'text/json': {
              schema: resolver(
                ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Delete multiple datapoints',
      tags: ['DataPoints'],
    }),
    validator('json', ApiCoreRequestsDeleteBatchSchema),
    validator(
      'form',
      z.object({
        Entities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                uri: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datapoints/count',
    describeRoute({
      deprecated: false,
      operationId: 'DataPoints_Count',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
            'application/xml': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
            'text/json': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
            'text/xml': { schema: resolver(ApiCoreResponsesCountResponceSchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Count the datapoints associated to the user',
      tags: ['DataPoints'],
    }),
    validator(
      'query',
      z.object({
        type: z.enum(['tp', 'tl']).exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        onlyFavorites: z.stringbool().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datapoints/:id',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreDtoDatapointsDatapointSchema) },
            'text/json': { schema: resolver(ApiCoreDtoDatapointsDatapointSchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Get a datapoint',
      tags: ['DataPoints'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datapoints/:id',
    describeRoute({
      deprecated: false,
      operationId: 'DataPoints_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'application/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Update a datapoint',
      tags: ['DataPoints'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', ApiCoreDtoDatapointsDatapointSchema),
    validator(
      'form',
      z.object({
        creationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        encodeIp: z.stringbool().exactOptional(),
        fifthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fifthConversionName: z.string().exactOptional(),
        firstConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        firstConversionName: z.string().exactOptional(),
        fourthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fourthConversionName: z.string().exactOptional(),
        groupId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        groupName: z.string().exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        isPublic: z.stringbool().exactOptional(),
        isSecured: z.stringbool().exactOptional(),
        lightTracking: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        preferred: z.stringbool().exactOptional(),
        redirectOnly: z.stringbool().exactOptional(),
        secondConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        secondConversionName: z.string().exactOptional(),
        status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                datapoints: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .exactOptional(),
                groups: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .exactOptional(),
                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        thirdConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        thirdConversionName: z.string().exactOptional(),
        title: z.string().exactOptional(),
        trackingCode: z.string().exactOptional(),
        type: z.enum(['TrackingLink', 'TrackingPixel']).exactOptional(),
        typeTL: z
          .object({
            appendQuery: z.stringbool().exactOptional(),
            browserDestinationItem:
              ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema.exactOptional(),
            destinationMode: z
              .enum([
                'Simple',
                'RandomDestination',
                'DestinationByLanguage',
                'SpilloverDestination',
                'DynamicUrl',
                'BrowserDestination',
                'DestinationByNation',
                'UniqueDestination',
                'SequentialDestination',
                'WeightedDestination',
              ])
              .exactOptional(),
            domainId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            encodeUrl: z.stringbool().exactOptional(),
            expirationClicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            expirationDate: z
              .string()
              .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
              .exactOptional(),
            firstUrl: z.string().exactOptional(),
            goDomainId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            hideUrl: z.stringbool().exactOptional(),
            hideUrlTitle: z.string().exactOptional(),
            isABTest: z.stringbool().exactOptional(),
            password: z.string().exactOptional(),
            pauseAfterClicksExpiration: z.stringbool().exactOptional(),
            pauseAfterDateExpiration: z.stringbool().exactOptional(),
            randomDestinationItems: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
              )
              .exactOptional(),
            redirectType: z.enum(['PermanentRedirect', 'TemporaryRedirect']).exactOptional(),
            referrerClean: z.enum(['None', 'Clean', 'Myself']).exactOptional(),
            scripts: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    name: z.string().exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            sequentialDestinationItems: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
              )
              .exactOptional(),
            spilloverDestinationItems: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
              )
              .exactOptional(),
            uniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema.exactOptional(),
            url: z.string().exactOptional(),
            urlAfterClicksExpiration: z.string().exactOptional(),
            urlAfterDateExpiration: z.string().exactOptional(),
            urlsByLanguage: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
              )
              .exactOptional(),
            urlsByNation: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
              )
              .exactOptional(),
            weightedDestinationItems: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    url: z.string().exactOptional(),
                    weight: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
          })
          .exactOptional(),
        typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.exactOptional(),
        writePermited: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datapoints/:id',
    describeRoute({
      deprecated: false,
      operationId: 'DataPoints_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'application/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Delete a datapoint',
      tags: ['DataPoints'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datapoints/:id/aggregated',
    describeRoute({
      deprecated: false,
      operationId: 'DataPoints_GetStatisticsSingle',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreDtoAggregatedAggregatedResultSchema) },
            'text/json': { schema: resolver(ApiCoreDtoAggregatedAggregatedResultSchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve statistics about this datapoint for a timeframe',
      tags: ['DataPoints'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        timeFrame: z.enum([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        hourly: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datapoints/:id/aggregated/list',
    describeRoute({
      deprecated: false,
      operationId: 'DataPoints_GetStatisticsList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
              ),
            },
            'text/json': {
              schema: resolver(
                ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
              ),
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary:
        'Retrieve statistics about this datapoint for a timeframe grouped by some temporal entity (day/week/month)',
      tags: ['DataPoints'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        timeFrame: z.enum([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        groupBy: z.enum(['week', 'month']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/datapoints/:id/favourite',
    describeRoute({
      deprecated: false,
      operationId: 'DataPoints_PatchFavourite',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'application/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Fast switch the "favourite" field of a datapoint',
      tags: ['DataPoints'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datapoints/:id/hits',
    describeRoute({
      deprecated: false,
      operationId: 'DataPoints_GetHits',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreDtoClickStreamHitListPageSchema) },
            'text/json': { schema: resolver(ApiCoreDtoClickStreamHitListPageSchema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Retrieve the list of events related to this datapoint.',
      tags: ['DataPoints'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        timeframe: z.enum([
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'custom',
        ]),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/datapoints/:id/notes',
    describeRoute({
      deprecated: false,
      operationId: 'DataPoints_PatchNotes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'application/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/json': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
            'text/xml': { schema: resolver(ApiCoreResponsesEntityUriSystemInt64Schema) },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Fast patch the "notes" field of a datapoint',
      tags: ['DataPoints'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('json', ApiCoreRequestsGenericTextPatchSchema),
    validator('form', ApiCoreRequestsGenericTextPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
