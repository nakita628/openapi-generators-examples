import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const statisticsHandler = new Hono()
  .get(
    '/statistics/v1/Scorings/consolidated',
    describeRoute({
      description: '/v1/Scorings/consolidated',
      operationId: '/v1/scorings/consolidated',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {
                Success: {
                  value:
                    '{\n    "Result": {\n        "DeviceToken": "",\n        "InstanceId": "",\n        "AppId": ,\n        "CompanyId": ,\n        "AccelerationScore": 81.48677248677248,\n        "BrakingScore": 78.63492063492063,\n        "SpeedingScore": 74.4973544973545,\n        "DistractedScore": 79.52910052910053,\n        "CorneringScore": 94.22751322751323,\n        "OverallScore": 78.77777777777777\n    },\n    "Status": 200,\n    "Title": "",\n    "Errors": []\n}',
                },
              },
            },
          },
          description: 'Success',
          headers: {
            'Content-Length': { schema: { example: '357', type: 'string' } },
            Date: { schema: { example: 'Tue, 30 Mar 2021 15:21:30 GMT', type: 'string' } },
            Server: { schema: { example: 'Microsoft-IIS/10.0', type: 'string' } },
            'Strict-Transport-Security': { schema: { example: 'max-age=2592000', type: 'string' } },
            'X-Powered-By': { schema: { example: 'ASP.NET', type: 'string' } },
            'X-StackifyID': {
              schema: {
                example: 'V2|9c8bce0d-f463-4e72-8e6f-29c60487c651|C51476|CD11',
                type: 'string',
              },
            },
          },
        },
      },
      summary: '/v1/Scorings/consolidated',
      tags: ['3. For back-end (Optional)', 'Consolidated safe scoring'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-17T01:04:22.840Z'] }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-18T01:04:22.840Z'] }),
          ),
          Tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          InstanceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/consolidated/daily',
    describeRoute({
      description: '/v1/Scorings/consolidated/daily',
      operationId: '/v1/scorings/consolidated/daily',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Success: {
                  value: {
                    Errors: [],
                    Result: [
                      {
                        AccelerationScore: 81.34408602150538,
                        AppId: '',
                        BrakingScore: 79.12903225806451,
                        CompanyId: '',
                        CorneringScore: 94.17204301075267,
                        DeviceToken: '',
                        DistractedScore: 79.53763440860214,
                        InstanceId: '',
                        OverallScore: 78.88172043010752,
                        ReportDate: '2021-01-17T00:00:00',
                        SpeedingScore: 74.20430107526882,
                      },
                      {
                        AccelerationScore: 81.625,
                        AppId: '',
                        BrakingScore: 78.15625,
                        CompanyId: '',
                        CorneringScore: 94.28125,
                        DeviceToken: '',
                        DistractedScore: 79.52083333333333,
                        InstanceId: '',
                        OverallScore: 78.67708333333333,
                        ReportDate: '2021-01-18T00:00:00',
                        SpeedingScore: 74.78125,
                      },
                    ],
                    Status: 200,
                    Title: '',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Errors: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                    Result: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          AccelerationScore: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [81.34408602150538] }),
                          ),
                          AppId: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [''] }),
                          ),
                          BrakingScore: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [79.12903225806451] }),
                          ),
                          CompanyId: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [''] }),
                          ),
                          CorneringScore: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [94.17204301075267] }),
                          ),
                          DeviceToken: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [''] }),
                          ),
                          DistractedScore: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [79.53763440860214] }),
                          ),
                          InstanceId: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [''] }),
                          ),
                          OverallScore: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [78.88172043010752] }),
                          ),
                          ReportDate: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-17T00:00:00'] }),
                          ),
                          SpeedingScore: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [74.20430107526882] }),
                          ),
                        }),
                      ),
                    ),
                    Status: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [200] }),
                    ),
                    Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {
            'Content-Length': { schema: { example: '704', type: 'string' } },
            Date: { schema: { example: 'Tue, 30 Mar 2021 15:24:20 GMT', type: 'string' } },
            Server: { schema: { example: 'Microsoft-IIS/10.0', type: 'string' } },
            'Strict-Transport-Security': { schema: { example: 'max-age=2592000', type: 'string' } },
            'X-Powered-By': { schema: { example: 'ASP.NET', type: 'string' } },
            'X-StackifyID': {
              schema: {
                example: 'V2|ec14616f-98c2-4f93-a834-44f2210ea79e|C51476|CD11',
                type: 'string',
              },
            },
          },
        },
      },
      summary: '/v1/Scorings/consolidated/daily',
      tags: ['3. For back-end (Optional)', 'Consolidated safe scoring'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-17T01:04:22.840Z'] }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-18T01:04:22.840Z'] }),
          ),
          Tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          InstanceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/individual/',
    describeRoute({
      description:
        "Safe driving score API. This API is a part of Telematics API that we provide to our clients.\n\nRating description presents the universal approach, developed by our company on the basis of many years of experience; most of the input variables presented in this document could be adopted depending on the needs of the company and the focus on the specific characteristics of clients' driving style.\nSince 2019 we have moved to the 3rd Generation of the scoring model which allows distinguishing a context of events and add penalty points in accordance with a level of risk generated by an event\n\n[More details](https://docs.telematicssdk.com)",
      operationId: 'userSafeScoringAccumulatedValueV1/scorings/individual',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Success: {
                  value: {
                    Errors: [],
                    Result: {
                      AccelerationScore: 79.9375,
                      AppId: '',
                      BrakingScore: 76.375,
                      CompanyId: '',
                      CorneringScore: 96.625,
                      DeviceToken: '',
                      DistractedScore: 94.0625,
                      InstanceId: '',
                      OverallScore: 84.3125,
                      SpeedingScore: 91.875,
                    },
                    Status: 200,
                    Title: '',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Errors: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                    Result: Schema.optionalKey(
                      Schema.Struct({
                        AccelerationScore: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [79.9375] }),
                        ),
                        AppId: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: [''] }),
                        ),
                        BrakingScore: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [76.375] }),
                        ),
                        CompanyId: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: [''] }),
                        ),
                        CorneringScore: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [96.625] }),
                        ),
                        DeviceToken: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: [''] }),
                        ),
                        DistractedScore: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [94.0625] }),
                        ),
                        InstanceId: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: [''] }),
                        ),
                        OverallScore: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [84.3125] }),
                        ),
                        SpeedingScore: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [91.875] }),
                        ),
                      }),
                    ),
                    Status: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [200] }),
                    ),
                    Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {
            'Content-Length': { schema: { example: '397', type: 'string' } },
            Date: { schema: { example: 'Tue, 23 Mar 2021 14:46:46 GMT', type: 'string' } },
            Server: { schema: { example: 'Microsoft-IIS/10.0', type: 'string' } },
            'Strict-Transport-Security': { schema: { example: 'max-age=2592000', type: 'string' } },
            'X-Powered-By': { schema: { example: 'ASP.NET', type: 'string' } },
            'X-StackifyID': {
              schema: {
                example: 'V2|cb7ff840-46a9-4bf4-85b0-7e78f513f05d|C51476|CD11',
                type: 'string',
              },
            },
          },
        },
      },
      summary: 'User safe scoring - Accumulated value - v1/Scorings/individual',
      tags: ['2. For mobile app (Optional)', '2.4. User safe scoring (Optional)'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-30'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Scorings/individual/daily',
    describeRoute({
      description: 'User safe scoring - daily value - /v1/Scorings/individual/daily',
      operationId: 'userSafeScoringDailyValue/v1/scorings/individual/daily',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Success: {
                  value: {
                    Errors: [],
                    Result: [
                      {
                        AccelerationScore: 53,
                        AppId: '',
                        BrakingScore: 100,
                        CalcDate: '2021-01-01T00:00:00',
                        CompanyId: '',
                        CorneringScore: 100,
                        DeviceToken: '',
                        DistractedScore: 100,
                        InstanceId: '',
                        OverallScore: 87,
                        SpeedingScore: 90,
                      },
                      {
                        AccelerationScore: 100,
                        AppId: '',
                        BrakingScore: 40,
                        CalcDate: '2021-01-16T00:00:00',
                        CompanyId: '',
                        CorneringScore: 100,
                        DeviceToken: '',
                        DistractedScore: 100,
                        InstanceId: '',
                        OverallScore: 54,
                        SpeedingScore: 100,
                      },
                      {
                        AccelerationScore: 77,
                        AppId: '',
                        BrakingScore: 70,
                        CalcDate: '2021-01-17T00:00:00',
                        CompanyId: '',
                        CorneringScore: 100,
                        DeviceToken: '',
                        DistractedScore: 100,
                        InstanceId: '',
                        OverallScore: 86,
                        SpeedingScore: 95,
                      },
                      {
                        AccelerationScore: 77,
                        AppId: '',
                        BrakingScore: 70,
                        CalcDate: '2021-01-18T00:00:00',
                        CompanyId: '',
                        CorneringScore: 100,
                        DeviceToken: '',
                        DistractedScore: 100,
                        InstanceId: '',
                        OverallScore: 86,
                        SpeedingScore: 95,
                      },
                      {
                        AccelerationScore: 77,
                        AppId: '',
                        BrakingScore: 70,
                        CalcDate: '2021-01-19T00:00:00',
                        CompanyId: '',
                        CorneringScore: 100,
                        DeviceToken: '',
                        DistractedScore: 100,
                        InstanceId: '',
                        OverallScore: 86,
                        SpeedingScore: 95,
                      },
                      {
                        AccelerationScore: 77,
                        AppId: '',
                        BrakingScore: 70,
                        CalcDate: '2021-01-20T00:00:00',
                        CompanyId: '',
                        CorneringScore: 100,
                        DeviceToken: '',
                        DistractedScore: 100,
                        InstanceId: '',
                        OverallScore: 86,
                        SpeedingScore: 95,
                      },
                    ],
                    Status: 200,
                    Title: '',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Errors: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                    Result: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          AccelerationScore: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [53] }),
                          ),
                          AppId: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [''] }),
                          ),
                          BrakingScore: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                          ),
                          CalcDate: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01T00:00:00'] }),
                          ),
                          CompanyId: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [''] }),
                          ),
                          CorneringScore: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                          ),
                          DeviceToken: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [''] }),
                          ),
                          DistractedScore: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [100] }),
                          ),
                          InstanceId: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [''] }),
                          ),
                          OverallScore: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [87] }),
                          ),
                          SpeedingScore: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [90] }),
                          ),
                        }),
                      ),
                    ),
                    Status: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [200] }),
                    ),
                    Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {
            'Content-Length': { schema: { example: '2277', type: 'string' } },
            Date: { schema: { example: 'Tue, 23 Mar 2021 14:49:18 GMT', type: 'string' } },
            Server: { schema: { example: 'Microsoft-IIS/10.0', type: 'string' } },
            'Strict-Transport-Security': { schema: { example: 'max-age=2592000', type: 'string' } },
            'X-Powered-By': { schema: { example: 'ASP.NET', type: 'string' } },
            'X-StackifyID': {
              schema: {
                example: 'V2|d0a12fe9-6d40-4c53-a9f6-3b36dcd388f3|C51476|CD11',
                type: 'string',
              },
            },
          },
        },
      },
      summary: 'User safe scoring - daily value - /v1/Scorings/individual/daily',
      tags: ['2. For mobile app (Optional)', '2.4. User safe scoring (Optional)'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-20'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/consolidated',
    describeRoute({
      description: '/v1/Statistics/consolidated',
      operationId: '/v1/statistics/consolidated',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {
                Success: {
                  value:
                    '{\n    "Result": {\n        "DeviceToken": "",\n        "InstanceId": "",\n        "AppId": "",\n        "CompanyId": "",\n        "TotalRegisteredUsers": ,\n        "ActiveUsers": ,\n        "MileageKm": ,\n        "MileageMile": ,\n        "TripsCount": ,\n        "DriverTripsCount": ,\n        "OtherTripsCount": ,\n        "MaxSpeedKmh": ,\n        "MaxSpeedMileh": ,\n        "AverageSpeedKmh": ,\n        "AverageSpeedMileh": ,\n        "TotalSpeedingKm": ,\n        "TotalSpeedingMile": ,\n        "AccelerationCount": ,\n        "BreakingCount": ,\n        "CorneringCount": ,\n        "PhoneUsageDurationMin": ,\n        "PhoneUsageDistanceKm": ,\n        "PhoneUsageDistanceMile": ,\n        "PhoneUsageOverSpeedDurationMin": ,\n        "PhoneUsageOverSpeedDistanceKm": ,\n        "PhoneUsageOverSpeedDistanceMile": ,\n        "DrivingTime": ,\n        "NightDrivingTime": ,\n        "DayDrivingTime": ,\n        "RushHoursDrivingTime": \n    },\n    "Status": 200,\n    "Title": "",\n    "Errors": []\n}',
                },
              },
            },
          },
          description: 'Success',
          headers: {
            'Content-Length': { schema: { example: '1032', type: 'string' } },
            Date: { schema: { example: 'Tue, 30 Mar 2021 14:54:32 GMT', type: 'string' } },
            Server: { schema: { example: 'Microsoft-IIS/10.0', type: 'string' } },
            'Strict-Transport-Security': { schema: { example: 'max-age=2592000', type: 'string' } },
            'X-Powered-By': { schema: { example: 'ASP.NET', type: 'string' } },
            'X-StackifyID': {
              schema: {
                example: 'V2|169f7565-24c7-4b0e-b5a2-db35c017b3ef|C51476|CD11',
                type: 'string',
              },
            },
          },
        },
      },
      summary: '/v1/Statistics/consolidated',
      tags: ['3. For back-end (Optional)', 'Consolidated statistics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-18'] }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-03-18'] }),
          ),
          Tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          InstanceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/consolidated/daily',
    describeRoute({
      description: '/v1/Statistics/consolidated/daily',
      operationId: '/v1/statistics/consolidated/daily',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {
                Success: {
                  value:
                    '{\n    "Result": [\n        {\n            "DeviceToken": "",\n            "InstanceId": "",\n            "AppId": "",\n            "CompanyId": "",\n            "ReportDate": "2021-01-17T00:00:00",\n            "RegisteredUsers": ,\n            "ActiveUsers": ,\n            "MileageKm": ,\n            "MileageMile": ,\n            "TripsCount": ,\n            "DriverTripsCount": ,\n            "OtherTripsCount": ,\n            "MaxSpeedKmh": ,\n            "MaxSpeedMileh": ,\n            "AverageSpeedKmh": ,\n            "AverageSpeedMileh": ,\n            "TotalSpeedingKm": ,\n            "TotalSpeedingMile": ,\n            "AccelerationCount": ,\n            "BreakingCount": ,\n            "CorneringCount": ,\n            "PhoneUsageDurationMin": ,\n            "PhoneUsageDistanceKm": ,\n            "PhoneUsageDistanceMile": ,\n            "PhoneUsageOverSpeedDurationMin": ,\n            "PhoneUsageOverSpeedDistanceKm": ,\n            "PhoneUsageOverSpeedDistanceMile": ,\n            "DrivingTime": ,\n            "NightDrivingTime": ,\n            "DayDrivingTime": ,\n            "RushHoursDrivingTime": \n        },\n        {\n             "DeviceToken": "",\n            "InstanceId": "",\n            "AppId": "",\n            "CompanyId": "",\n            "ReportDate": "2021-01-17T00:00:00",\n            "RegisteredUsers": ,\n            "ActiveUsers": ,\n            "MileageKm": ,\n            "MileageMile": ,\n            "TripsCount": ,\n            "DriverTripsCount": ,\n            "OtherTripsCount": ,\n            "MaxSpeedKmh": ,\n            "MaxSpeedMileh": ,\n            "AverageSpeedKmh": ,\n            "AverageSpeedMileh": ,\n            "TotalSpeedingKm": ,\n            "TotalSpeedingMile": ,\n            "AccelerationCount": ,\n            "BreakingCount": ,\n            "CorneringCount": ,\n            "PhoneUsageDurationMin": ,\n            "PhoneUsageDistanceKm": ,\n            "PhoneUsageDistanceMile": ,\n            "PhoneUsageOverSpeedDurationMin": ,\n            "PhoneUsageOverSpeedDistanceKm": ,\n            "PhoneUsageOverSpeedDistanceMile": ,\n            "DrivingTime": ,\n            "NightDrivingTime": ,\n            "DayDrivingTime": ,\n            "RushHoursDrivingTime": \n            \n        }\n    ],\n    "Status": 200,\n    "Title": "",\n    "Errors": []\n}',
                },
              },
            },
          },
          description: 'Success',
          headers: {
            'Content-Length': { schema: { example: '1987', type: 'string' } },
            Date: { schema: { example: 'Tue, 30 Mar 2021 15:04:45 GMT', type: 'string' } },
            Server: { schema: { example: 'Microsoft-IIS/10.0', type: 'string' } },
            'Strict-Transport-Security': { schema: { example: 'max-age=2592000', type: 'string' } },
            'X-Powered-By': { schema: { example: 'ASP.NET', type: 'string' } },
            'X-StackifyID': {
              schema: {
                example: 'V2|9245ff7b-9b0a-40a5-82d2-7c6d81a425f0|C51476|CD11',
                type: 'string',
              },
            },
          },
        },
      },
      summary: '/v1/Statistics/consolidated/daily',
      tags: ['3. For back-end (Optional)', 'Consolidated statistics'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-17'] }),
          ),
          EndDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-18'] }),
          ),
          Tag: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          InstanceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          AppId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          CompanyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/individual/',
    describeRoute({
      description: 'User statistics - Accumulated value - /v1/Statistics/individual',
      operationId: 'userStatisticsAccumulatedValue/v1/statistics/individual',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Success: {
                  value: {
                    Errors: [],
                    Result: {
                      AccelerationCount: 9,
                      AppId: '',
                      AverageSpeedKmh: 49.581539514805385,
                      AverageSpeedMileh: 30.80996865450006,
                      BreakingCount: 10,
                      CompanyId: '',
                      CorneringCount: 4,
                      DayDrivingTime: 189.4333329200745,
                      DeviceToken: '',
                      DriverTripsCount: 8,
                      DrivingTime: 302.45000000000005,
                      InstanceId: '',
                      MaxSpeedKmh: 184.2121734619141,
                      MaxSpeedMileh: 114.4694445892334,
                      MileageKm: 252.6,
                      MileageMile: 156.96563999999998,
                      NightDrivingTime: 0,
                      OtherTripsCount: 0,
                      PhoneUsageDistanceKm: 6.418,
                      PhoneUsageDistanceMile: 3.9881452,
                      PhoneUsageDurationMin: 6.566666666666666,
                      PhoneUsageOverSpeedDistanceKm: 0.268,
                      PhoneUsageOverSpeedDistanceMile: 0.1665352,
                      PhoneUsageOverSpeedDurationMin: 0.18333333333333332,
                      RushHoursDrivingTime: 115.13333320617676,
                      TotalSpeedingKm: 68.81,
                      TotalSpeedingMile: 42.758534,
                      TripsCount: 8,
                    },
                    Status: 200,
                    Title: '',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Errors: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                    Result: Schema.optionalKey(
                      Schema.Struct({
                        AccelerationCount: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [9] }),
                        ),
                        AppId: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: [''] }),
                        ),
                        AverageSpeedKmh: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [49.581539514805385] }),
                        ),
                        AverageSpeedMileh: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [30.80996865450006] }),
                        ),
                        BreakingCount: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [10] }),
                        ),
                        CompanyId: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: [''] }),
                        ),
                        CorneringCount: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [4] }),
                        ),
                        DayDrivingTime: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [189.4333329200745] }),
                        ),
                        DeviceToken: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: [''] }),
                        ),
                        DriverTripsCount: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [8] }),
                        ),
                        DrivingTime: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [302.45000000000005] }),
                        ),
                        InstanceId: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: [''] }),
                        ),
                        MaxSpeedKmh: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [184.2121734619141] }),
                        ),
                        MaxSpeedMileh: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [114.4694445892334] }),
                        ),
                        MileageKm: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [252.6] }),
                        ),
                        MileageMile: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [156.96563999999998] }),
                        ),
                        NightDrivingTime: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                        ),
                        OtherTripsCount: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                        ),
                        PhoneUsageDistanceKm: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [6.418] }),
                        ),
                        PhoneUsageDistanceMile: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [3.9881452] }),
                        ),
                        PhoneUsageDurationMin: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [6.566666666666666] }),
                        ),
                        PhoneUsageOverSpeedDistanceKm: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [0.268] }),
                        ),
                        PhoneUsageOverSpeedDistanceMile: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [0.1665352] }),
                        ),
                        PhoneUsageOverSpeedDurationMin: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [0.18333333333333332] }),
                        ),
                        RushHoursDrivingTime: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [115.13333320617676] }),
                        ),
                        TotalSpeedingKm: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [68.81] }),
                        ),
                        TotalSpeedingMile: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [42.758534] }),
                        ),
                        TripsCount: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [8] }),
                        ),
                      }),
                    ),
                    Status: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [200] }),
                    ),
                    Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {
            'Content-Length': { schema: { example: '990', type: 'string' } },
            Date: { schema: { example: 'Sun, 21 Mar 2021 15:09:02 GMT', type: 'string' } },
            Server: { schema: { example: 'Microsoft-IIS/10.0', type: 'string' } },
            'Strict-Transport-Security': { schema: { example: 'max-age=2592000', type: 'string' } },
            'X-Powered-By': { schema: { example: 'ASP.NET', type: 'string' } },
            'X-StackifyID': {
              schema: {
                example: 'V2|91fcbf2c-86d9-4aeb-bad3-4e05af6dee4e|C51476|CD11',
                type: 'string',
              },
            },
          },
        },
      },
      summary: 'User statistics - Accumulated value - /v1/Statistics/individual',
      tags: ['2. For mobile app (Optional)', '2.1. User statistics (Optional)'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-30'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/v1/Statistics/individual/daily/',
    describeRoute({
      description: 'User statistice - Daily value - v1/Statistics/individual/daily',
      operationId: 'userStatisticeDailyValueV1/statistics/individual/daily',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Success: {
                  value: {
                    Errors: [],
                    Result: [
                      {
                        AccelerationCount: 0,
                        AppId: '',
                        AverageSpeedKmh: 31.62167150248652,
                        AverageSpeedMileh: 19.649706671645124,
                        BreakingCount: 0,
                        CompanyId: '',
                        CorneringCount: 0,
                        DayDrivingTime: 2.1500000953674316,
                        DeviceToken: '',
                        DriverTripsCount: 1,
                        DrivingTime: 2.1333333333333333,
                        InstanceId: '',
                        MaxSpeedKmh: 52.30799865722656,
                        MaxSpeedMileh: 32.504190365600586,
                        MileageKm: 1.079,
                        MileageMile: 0.6704905999999999,
                        NightDrivingTime: 0,
                        OtherTripsCount: 0,
                        PhoneUsageDistanceKm: 0,
                        PhoneUsageDistanceMile: 0,
                        PhoneUsageDurationMin: 0,
                        PhoneUsageOverSpeedDistanceKm: 0,
                        PhoneUsageOverSpeedDistanceMile: 0,
                        PhoneUsageOverSpeedDurationMin: 0,
                        ReportDate: '2021-01-13T00:00:00',
                        RushHoursDrivingTime: 0,
                        TotalSpeedingKm: 0.138,
                        TotalSpeedingMile: 0.0857532,
                        TripsCount: 1,
                      },
                      {
                        AccelerationCount: 1,
                        AppId: '',
                        AverageSpeedKmh: 54.91027270725287,
                        AverageSpeedMileh: 34.121243460286934,
                        BreakingCount: 4,
                        CompanyId: '',
                        CorneringCount: 0,
                        DayDrivingTime: 20.733333587646484,
                        DeviceToken: '',
                        DriverTripsCount: 1,
                        DrivingTime: 70.05,
                        InstanceId: '',
                        MaxSpeedKmh: 86.25599670410156,
                        MaxSpeedMileh: 53.59947635192871,
                        MileageKm: 47.571,
                        MileageMile: 29.560619399999997,
                        NightDrivingTime: 0,
                        OtherTripsCount: 0,
                        PhoneUsageDistanceKm: 0,
                        PhoneUsageDistanceMile: 0,
                        PhoneUsageDurationMin: 0,
                        PhoneUsageOverSpeedDistanceKm: 0,
                        PhoneUsageOverSpeedDistanceMile: 0,
                        PhoneUsageOverSpeedDurationMin: 0,
                        ReportDate: '2021-01-16T00:00:00',
                        RushHoursDrivingTime: 49.31666564941406,
                        TotalSpeedingKm: 9.688,
                        TotalSpeedingMile: 6.0201232,
                        TripsCount: 1,
                      },
                      {
                        AccelerationCount: 1,
                        AppId: '',
                        AverageSpeedKmh: 54.609083795975295,
                        AverageSpeedMileh: 33.93408467081905,
                        BreakingCount: 0,
                        CompanyId: '',
                        CorneringCount: 2,
                        DayDrivingTime: 38.46666717529297,
                        DeviceToken: '',
                        DriverTripsCount: 2,
                        DrivingTime: 38.516666666666666,
                        InstanceId: '',
                        MaxSpeedKmh: 184.2121734619141,
                        MaxSpeedMileh: 114.4694445892334,
                        MileageKm: 36.168,
                        MileageMile: 22.4747952,
                        NightDrivingTime: 0,
                        OtherTripsCount: 0,
                        PhoneUsageDistanceKm: 0,
                        PhoneUsageDistanceMile: 0,
                        PhoneUsageDurationMin: 0,
                        PhoneUsageOverSpeedDistanceKm: 0,
                        PhoneUsageOverSpeedDistanceMile: 0,
                        PhoneUsageOverSpeedDurationMin: 0,
                        ReportDate: '2021-01-23T00:00:00',
                        RushHoursDrivingTime: 0,
                        TotalSpeedingKm: 8.501,
                        TotalSpeedingMile: 5.282521399999999,
                        TripsCount: 2,
                      },
                      {
                        AccelerationCount: 1,
                        AppId: '',
                        AverageSpeedKmh: 55.49496621041352,
                        AverageSpeedMileh: 34.48457200315096,
                        BreakingCount: 1,
                        CompanyId: '',
                        CorneringCount: 2,
                        DayDrivingTime: 101.63333129882812,
                        DeviceToken: '',
                        DriverTripsCount: 1,
                        DrivingTime: 102.6,
                        InstanceId: '',
                        MaxSpeedKmh: 83.7537612915039,
                        MaxSpeedMileh: 52.044587266540525,
                        MileageKm: 84.929,
                        MileageMile: 52.7748806,
                        NightDrivingTime: 0,
                        OtherTripsCount: 0,
                        PhoneUsageDistanceKm: 3.184,
                        PhoneUsageDistanceMile: 1.9785376,
                        PhoneUsageDurationMin: 3.6166666666666663,
                        PhoneUsageOverSpeedDistanceKm: 0.268,
                        PhoneUsageOverSpeedDistanceMile: 0.1665352,
                        PhoneUsageOverSpeedDurationMin: 0.18333333333333332,
                        ReportDate: '2021-01-24T00:00:00',
                        RushHoursDrivingTime: 0,
                        TotalSpeedingKm: 23.061,
                        TotalSpeedingMile: 14.3301054,
                        TripsCount: 1,
                      },
                      {
                        AccelerationCount: 6,
                        AppId: '',
                        AverageSpeedKmh: 51.27170335789872,
                        AverageSpeedMileh: 31.860236466598263,
                        BreakingCount: 5,
                        CompanyId: '',
                        CorneringCount: 0,
                        DayDrivingTime: 26.450000762939453,
                        DeviceToken: '',
                        DriverTripsCount: 3,
                        DrivingTime: 89.15,
                        InstanceId: '',
                        MaxSpeedKmh: 126.8407211303711,
                        MaxSpeedMileh: 78.81882411041259,
                        MileageKm: 82.853,
                        MileageMile: 51.484854199999994,
                        NightDrivingTime: 0,
                        OtherTripsCount: 0,
                        PhoneUsageDistanceKm: 3.234,
                        PhoneUsageDistanceMile: 2.0096076,
                        PhoneUsageDurationMin: 2.95,
                        PhoneUsageOverSpeedDistanceKm: 0,
                        PhoneUsageOverSpeedDistanceMile: 0,
                        PhoneUsageOverSpeedDurationMin: 0,
                        ReportDate: '2021-01-30T00:00:00',
                        RushHoursDrivingTime: 65.8166675567627,
                        TotalSpeedingKm: 27.422,
                        TotalSpeedingMile: 17.0400308,
                        TripsCount: 3,
                      },
                    ],
                    Status: 200,
                    Title: '',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Errors: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                    Result: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          AccelerationCount: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                          ),
                          AppId: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [''] }),
                          ),
                          AverageSpeedKmh: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [31.62167150248652] }),
                          ),
                          AverageSpeedMileh: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [19.649706671645124] }),
                          ),
                          BreakingCount: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                          ),
                          CompanyId: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [''] }),
                          ),
                          CorneringCount: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                          ),
                          DayDrivingTime: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [2.1500000953674316] }),
                          ),
                          DeviceToken: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [''] }),
                          ),
                          DriverTripsCount: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                          ),
                          DrivingTime: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [2.1333333333333333] }),
                          ),
                          InstanceId: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [''] }),
                          ),
                          MaxSpeedKmh: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [52.30799865722656] }),
                          ),
                          MaxSpeedMileh: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [32.504190365600586] }),
                          ),
                          MileageKm: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [1.079] }),
                          ),
                          MileageMile: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0.6704905999999999] }),
                          ),
                          NightDrivingTime: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                          ),
                          OtherTripsCount: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                          ),
                          PhoneUsageDistanceKm: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                          ),
                          PhoneUsageDistanceMile: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                          ),
                          PhoneUsageDurationMin: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                          ),
                          PhoneUsageOverSpeedDistanceKm: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                          ),
                          PhoneUsageOverSpeedDistanceMile: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                          ),
                          PhoneUsageOverSpeedDurationMin: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                          ),
                          ReportDate: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-13T00:00:00'] }),
                          ),
                          RushHoursDrivingTime: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                          ),
                          TotalSpeedingKm: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0.138] }),
                          ),
                          TotalSpeedingMile: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0.0857532] }),
                          ),
                          TripsCount: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                          ),
                        }),
                      ),
                    ),
                    Status: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [200] }),
                    ),
                    Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {
            'Content-Length': { schema: { example: '4697', type: 'string' } },
            Date: { schema: { example: 'Sun, 21 Mar 2021 15:10:34 GMT', type: 'string' } },
            Server: { schema: { example: 'Microsoft-IIS/10.0', type: 'string' } },
            'Strict-Transport-Security': { schema: { example: 'max-age=2592000', type: 'string' } },
            'X-Powered-By': { schema: { example: 'ASP.NET', type: 'string' } },
            'X-StackifyID': {
              schema: {
                example: 'V2|3e7c749f-f8d0-4175-b94e-4aaf3a3f3236|C51476|CD11',
                type: 'string',
              },
            },
          },
        },
      },
      summary: 'User statistice - Daily value - v1/Statistics/individual/daily',
      tags: ['2. For mobile app (Optional)', '2.1. User statistics (Optional)'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-03-30'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-03-30'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
