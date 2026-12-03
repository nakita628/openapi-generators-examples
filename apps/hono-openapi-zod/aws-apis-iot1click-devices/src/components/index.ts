import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StringMin12Max40Schema = z.string().min(12).max(40).meta({ ref: '__stringMin12Max40' })

export type StringMin12Max40 = z.infer<typeof StringMin12Max40Schema>

export const IntegerSchema = z.int().meta({ ref: '__integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const ClaimDevicesByClaimCodeResponseSchema = z
  .object({
    ClaimCode: z
      .intersection(
        StringMin12Max40Schema,
        z.any().meta({ description: 'The claim code provided by the device manufacturer.' }),
      )
      .exactOptional(),
    Total: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of devices associated with the claim code that has been processed in\n the claim request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ClaimDevicesByClaimCodeResponse' })

export type ClaimDevicesByClaimCodeResponse = z.infer<typeof ClaimDevicesByClaimCodeResponseSchema>

export const InvalidRequestExceptionSchema = z.any().meta({ ref: 'InvalidRequestException' })

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = z.any().meta({ ref: 'InternalFailureException' })

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const ForbiddenExceptionSchema = z.any().meta({ ref: 'ForbiddenException' })

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const StringSchema = z.string().meta({ ref: '__string' })

export type String = z.infer<typeof StringSchema>

export const DeviceAttributesSchema = z
  .record(z.string(), StringSchema)
  .meta({ description: '\n DeviceAttributes is a string-to-string map specified by the user.' })
  .meta({ ref: 'DeviceAttributes' })

export type DeviceAttributes = z.infer<typeof DeviceAttributesSchema>

export const BooleanSchema = z.boolean().meta({ ref: '__boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const DoubleMin0Max100Schema = z.number().meta({ ref: '__doubleMin0Max100' })

export type DoubleMin0Max100 = z.infer<typeof DoubleMin0Max100Schema>

export const MapOfStringSchema = z.record(z.string(), StringSchema).meta({ ref: '__mapOf__string' })

export type MapOfString = z.infer<typeof MapOfStringSchema>

export const DeviceDescriptionSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the device.' }))
      .exactOptional(),
    Attributes: z
      .intersection(
        DeviceAttributesSchema,
        z
          .any()
          .meta({
            description:
              'An array of zero or more elements of DeviceAttribute objects providing\n user specified device attributes.',
          }),
      )
      .exactOptional(),
    DeviceId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier of the device.' }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'A Boolean value indicating whether or not the device is enabled.',
          }),
      )
      .exactOptional(),
    RemainingLife: z
      .intersection(
        DoubleMin0Max100Schema,
        z
          .any()
          .meta({
            description:
              'A value between 0 and 1 inclusive, representing the fraction of life remaining for the\n device.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The type of the device, such as "button".' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({ description: 'The tags currently associated with the AWS IoT 1-Click device.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeviceDescription' })

export type DeviceDescription = z.infer<typeof DeviceDescriptionSchema>

export const DescribeDeviceResponseSchema = z
  .object({
    DeviceDescription: z
      .intersection(DeviceDescriptionSchema, z.any().meta({ description: 'Device details.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDeviceResponse' })

export type DescribeDeviceResponse = z.infer<typeof DescribeDeviceResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const FinalizeDeviceClaimResponseSchema = z
  .object({
    State: z
      .intersection(StringSchema, z.any().meta({ description: "The device's final claim state." }))
      .exactOptional(),
  })
  .meta({ ref: 'FinalizeDeviceClaimResponse' })

export type FinalizeDeviceClaimResponse = z.infer<typeof FinalizeDeviceClaimResponseSchema>

export const PreconditionFailedExceptionSchema = z
  .any()
  .meta({ ref: 'PreconditionFailedException' })

export type PreconditionFailedException = z.infer<typeof PreconditionFailedExceptionSchema>

export const ResourceConflictExceptionSchema = z.any().meta({ ref: 'ResourceConflictException' })

export type ResourceConflictException = z.infer<typeof ResourceConflictExceptionSchema>

export const DeviceMethodSchema = z
  .object({
    DeviceType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The type of the device, such as "button".' }),
      )
      .exactOptional(),
    MethodName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the method applicable to the deviceType.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeviceMethod' })

export type DeviceMethod = z.infer<typeof DeviceMethodSchema>

export const ListOfDeviceMethodSchema = z
  .array(DeviceMethodSchema)
  .meta({ ref: '__listOfDeviceMethod' })

export type ListOfDeviceMethod = z.infer<typeof ListOfDeviceMethodSchema>

export const GetDeviceMethodsResponseSchema = z
  .object({
    DeviceMethods: z
      .intersection(
        ListOfDeviceMethodSchema,
        z.any().meta({ description: 'List of available device APIs.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDeviceMethodsResponse' })

export type GetDeviceMethodsResponse = z.infer<typeof GetDeviceMethodsResponseSchema>

export const InitiateDeviceClaimResponseSchema = z
  .object({
    State: z
      .intersection(StringSchema, z.any().meta({ description: "The device's final claim state." }))
      .exactOptional(),
  })
  .meta({ ref: 'InitiateDeviceClaimResponse' })

export type InitiateDeviceClaimResponse = z.infer<typeof InitiateDeviceClaimResponseSchema>

export const InvokeDeviceMethodResponseSchema = z
  .object({
    DeviceMethodResponse: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'A JSON encoded string containing the device method response.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'InvokeDeviceMethodResponse' })

export type InvokeDeviceMethodResponse = z.infer<typeof InvokeDeviceMethodResponseSchema>

export const RangeNotSatisfiableExceptionSchema = z
  .any()
  .meta({ ref: 'RangeNotSatisfiableException' })

export type RangeNotSatisfiableException = z.infer<typeof RangeNotSatisfiableExceptionSchema>

export const AttributesSchema = z.object({}).meta({ ref: 'Attributes' })

export type Attributes = z.infer<typeof AttributesSchema>

export const DeviceSchema = z
  .object({
    Attributes: z
      .intersection(
        AttributesSchema,
        z
          .any()
          .meta({
            description: 'The user specified attributes associated with the device for an event.',
          }),
      )
      .exactOptional(),
    DeviceId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The unique identifier of the device.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The device type, such as "button".' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'Device' })

export type Device = z.infer<typeof DeviceSchema>

export const DeviceEventSchema = z
  .object({
    Device: z
      .intersection(
        DeviceSchema,
        z
          .any()
          .meta({ description: 'An object representing the device associated with the event.' }),
      )
      .exactOptional(),
    StdEvent: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A serialized JSON object representing the device-type specific event.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeviceEvent' })

export type DeviceEvent = z.infer<typeof DeviceEventSchema>

export const ListOfDeviceEventSchema = z
  .array(DeviceEventSchema)
  .meta({ ref: '__listOfDeviceEvent' })

export type ListOfDeviceEvent = z.infer<typeof ListOfDeviceEventSchema>

export const ListDeviceEventsResponseSchema = z
  .object({
    Events: z
      .intersection(
        ListOfDeviceEventSchema,
        z
          .any()
          .meta({
            description:
              'An array of zero or more elements describing the event(s) associated with the\n device.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The token to retrieve the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDeviceEventsResponse' })

export type ListDeviceEventsResponse = z.infer<typeof ListDeviceEventsResponseSchema>

export const ListOfDeviceDescriptionSchema = z
  .array(DeviceDescriptionSchema)
  .meta({ ref: '__listOfDeviceDescription' })

export type ListOfDeviceDescription = z.infer<typeof ListOfDeviceDescriptionSchema>

export const ListDevicesResponseSchema = z
  .object({
    Devices: z
      .intersection(
        ListOfDeviceDescriptionSchema,
        z.any().meta({ description: 'A list of devices.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The token to retrieve the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDevicesResponse' })

export type ListDevicesResponse = z.infer<typeof ListDevicesResponseSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const UnclaimDeviceResponseSchema = z
  .object({
    State: z
      .intersection(StringSchema, z.any().meta({ description: "The device's final claim state." }))
      .exactOptional(),
  })
  .meta({ ref: 'UnclaimDeviceResponse' })

export type UnclaimDeviceResponse = z.infer<typeof UnclaimDeviceResponseSchema>

export const UpdateDeviceStateResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateDeviceStateResponse' })

export type UpdateDeviceStateResponse = z.infer<typeof UpdateDeviceStateResponseSchema>

export const ClaimDevicesByClaimCodeRequestSchema = z
  .object({})
  .meta({ ref: 'ClaimDevicesByClaimCodeRequest' })

export type ClaimDevicesByClaimCodeRequest = z.infer<typeof ClaimDevicesByClaimCodeRequestSchema>

export const DescribeDeviceRequestSchema = z.object({}).meta({ ref: 'DescribeDeviceRequest' })

export type DescribeDeviceRequest = z.infer<typeof DescribeDeviceRequestSchema>

export const FinalizeDeviceClaimRequestSchema = z
  .object({
    Tags: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'FinalizeDeviceClaimRequest' })

export type FinalizeDeviceClaimRequest = z.infer<typeof FinalizeDeviceClaimRequestSchema>

export const GetDeviceMethodsRequestSchema = z.object({}).meta({ ref: 'GetDeviceMethodsRequest' })

export type GetDeviceMethodsRequest = z.infer<typeof GetDeviceMethodsRequestSchema>

export const InitiateDeviceClaimRequestSchema = z
  .object({})
  .meta({ ref: 'InitiateDeviceClaimRequest' })

export type InitiateDeviceClaimRequest = z.infer<typeof InitiateDeviceClaimRequestSchema>

export const InvokeDeviceMethodRequestSchema = z
  .object({
    DeviceMethod: z
      .intersection(
        DeviceMethodSchema,
        z.any().meta({ description: 'The device method to invoke.' }),
      )
      .exactOptional(),
    DeviceMethodParameters: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A JSON encoded string containing the device method request parameters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'InvokeDeviceMethodRequest' })

export type InvokeDeviceMethodRequest = z.infer<typeof InvokeDeviceMethodRequestSchema>

export const TimestampIso8601Schema = z.iso
  .datetime({ offset: true })
  .meta({ ref: '__timestampIso8601' })

export type TimestampIso8601 = z.infer<typeof TimestampIso8601Schema>

export const MaxResultsSchema = z.int().min(1).max(250).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListDeviceEventsRequestSchema = z.object({}).meta({ ref: 'ListDeviceEventsRequest' })

export type ListDeviceEventsRequest = z.infer<typeof ListDeviceEventsRequestSchema>

export const ListDevicesRequestSchema = z.object({}).meta({ ref: 'ListDevicesRequest' })

export type ListDevicesRequest = z.infer<typeof ListDevicesRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TagResourceRequestSchema = z
  .object({
    Tags: z.intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
        }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UnclaimDeviceRequestSchema = z.object({}).meta({ ref: 'UnclaimDeviceRequest' })

export type UnclaimDeviceRequest = z.infer<typeof UnclaimDeviceRequestSchema>

export const ListOfStringSchema = z.array(StringSchema).meta({ ref: '__listOf__string' })

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDeviceStateRequestSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'If true, the device is enabled. If false, the device is\n disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateDeviceStateRequest' })

export type UpdateDeviceStateRequest = z.infer<typeof UpdateDeviceStateRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
