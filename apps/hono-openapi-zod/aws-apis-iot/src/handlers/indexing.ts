import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InternalFailureExceptionSchema,
  GetIndexingConfigurationResponseSchema,
  UpdateIndexingConfigurationResponseSchema,
  ThingIndexingModeSchema,
  ThingConnectivityIndexingModeSchema,
  DeviceDefenderIndexingModeSchema,
  NamedShadowIndexingModeSchema,
  FieldsSchema,
  IndexingFilterSchema,
  ThingGroupIndexingModeSchema,
} from '../components'

export const indexingHandler = new Hono()
  .get(
    '/indexing/config',
    describeRoute({
      operationId: 'GetIndexingConfiguration',
      description:
        '<p>Gets the indexing configuration.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetIndexingConfiguration</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetIndexingConfigurationResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexing/config',
    describeRoute({
      operationId: 'UpdateIndexingConfiguration',
      description:
        '<p>Updates the search configuration.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateIndexingConfiguration</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateIndexingConfigurationResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        thingIndexingConfiguration: z
          .object({
            thingIndexingMode: z
              .intersection(
                ThingIndexingModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Thing indexing mode. Valid values are:</p> <ul> <li> <p>REGISTRY – Your thing index contains registry data only.</p> </li> <li> <p>REGISTRY_AND_SHADOW - Your thing index contains registry and shadow data.</p> </li> <li> <p>OFF - Thing indexing is disabled.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            thingConnectivityIndexingMode: z
              .intersection(
                ThingConnectivityIndexingModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Thing connectivity indexing mode. Valid values are: </p> <ul> <li> <p>STATUS – Your thing index contains connectivity status. To enable thing connectivity indexing, <i>thingIndexMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Thing connectivity status indexing is disabled.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            deviceDefenderIndexingMode: z
              .intersection(
                DeviceDefenderIndexingModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Device Defender indexing mode. Valid values are:</p> <ul> <li> <p>VIOLATIONS – Your thing index contains Device Defender violations. To enable Device Defender indexing, <i>deviceDefenderIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Device Defender indexing is disabled.</p> </li> </ul> <p>For more information about Device Defender violations, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender-detect.html">Device Defender Detect.</a> </p>',
                  }),
              )
              .exactOptional(),
            namedShadowIndexingMode: z
              .intersection(
                NamedShadowIndexingModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Named shadow indexing mode. Valid values are:</p> <ul> <li> <p>ON – Your thing index contains named shadow. To enable thing named shadow indexing, <i>namedShadowIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Named shadow indexing is disabled.</p> </li> </ul> <p>For more information about Shadows, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html">IoT Device Shadow service.</a> </p>',
                  }),
              )
              .exactOptional(),
            managedFields: z
              .intersection(
                FieldsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains fields that are indexed and whose types are already known by the Fleet Indexing service.',
                  }),
              )
              .exactOptional(),
            customFields: z
              .intersection(
                FieldsSchema,
                z.any().meta({ description: 'Contains custom field names and their data type.' }),
              )
              .exactOptional(),
            filter: z
              .intersection(
                IndexingFilterSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Provides additional filters for specific data sources. Named shadow is the only data source that currently supports and requires a filter. To add named shadows to your fleet indexing configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your shadow names in <code>filter</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The thing indexing configuration. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-index.html">Managing Thing Indexing</a>.',
          })
          .exactOptional(),
        thingGroupIndexingConfiguration: z
          .object({
            thingGroupIndexingMode: z
              .intersection(
                ThingGroupIndexingModeSchema,
                z.any().meta({ description: 'Thing group indexing mode.' }),
              )
              .exactOptional(),
            managedFields: z
              .intersection(
                FieldsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains fields that are indexed and whose types are already known by the Fleet Indexing service. This is an optional field. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-fleet-index.html#managed-field">Managed fields</a> in the <i>Amazon Web Services IoT Core Developer Guide</i>.',
                  }),
              )
              .exactOptional(),
            customFields: z
              .intersection(
                FieldsSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A list of thing group fields to index. This list cannot contain any managed fields. Use the GetIndexingConfiguration API to get a list of managed fields.</p> <p>Contains custom field names and their data type.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Thing group indexing configuration.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
