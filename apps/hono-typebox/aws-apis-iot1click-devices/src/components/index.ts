import { Type, type Static } from 'typebox'

export const StringMin12Max40Schema = Type.String({ minLength: 12, maxLength: 40 })

export type StringMin12Max40 = Static<typeof StringMin12Max40Schema>

export const IntegerSchema = Type.Integer()

export type Integer = Static<typeof IntegerSchema>

export const ClaimDevicesByClaimCodeResponseSchema = Type.Object({
  ClaimCode: Type.Optional(
    Type.Intersect([
      StringMin12Max40Schema,
      Type.Any({ description: 'The claim code provided by the device manufacturer.' }),
    ]),
  ),
  Total: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The total number of devices associated with the claim code that has been processed in\n the claim request.',
      }),
    ]),
  ),
})

export type ClaimDevicesByClaimCodeResponse = Static<typeof ClaimDevicesByClaimCodeResponseSchema>

export const InvalidRequestExceptionSchema = Type.Any()

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any()

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any()

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const StringSchema = Type.String()

export type String = Static<typeof StringSchema>

export const DeviceAttributesSchema = Type.Record(Type.String(), StringSchema, {
  description: '\n DeviceAttributes is a string-to-string map specified by the user.',
})

export type DeviceAttributes = Static<typeof DeviceAttributesSchema>

export const BooleanSchema = Type.Boolean()

export type Boolean = Static<typeof BooleanSchema>

export const DoubleMin0Max100Schema = Type.Number()

export type DoubleMin0Max100 = Static<typeof DoubleMin0Max100Schema>

export const MapOfStringSchema = Type.Record(Type.String(), StringSchema)

export type MapOfString = Static<typeof MapOfStringSchema>

export const DeviceDescriptionSchema = Type.Object({
  Arn: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the device.' })]),
  ),
  Attributes: Type.Optional(
    Type.Intersect([
      DeviceAttributesSchema,
      Type.Any({
        description:
          'An array of zero or more elements of DeviceAttribute objects providing\n user specified device attributes.',
      }),
    ]),
  ),
  DeviceId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier of the device.' }),
    ]),
  ),
  Enabled: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'A Boolean value indicating whether or not the device is enabled.' }),
    ]),
  ),
  RemainingLife: Type.Optional(
    Type.Intersect([
      DoubleMin0Max100Schema,
      Type.Any({
        description:
          'A value between 0 and 1 inclusive, representing the fraction of life remaining for the\n device.',
      }),
    ]),
  ),
  Type: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The type of the device, such as "button".' }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([
      MapOfStringSchema,
      Type.Any({ description: 'The tags currently associated with the AWS IoT 1-Click device.' }),
    ]),
  ),
})

export type DeviceDescription = Static<typeof DeviceDescriptionSchema>

export const DescribeDeviceResponseSchema = Type.Object({
  DeviceDescription: Type.Optional(
    Type.Intersect([DeviceDescriptionSchema, Type.Any({ description: 'Device details.' })]),
  ),
})

export type DescribeDeviceResponse = Static<typeof DescribeDeviceResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const FinalizeDeviceClaimResponseSchema = Type.Object({
  State: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: "The device's final claim state." })]),
  ),
})

export type FinalizeDeviceClaimResponse = Static<typeof FinalizeDeviceClaimResponseSchema>

export const PreconditionFailedExceptionSchema = Type.Any()

export type PreconditionFailedException = Static<typeof PreconditionFailedExceptionSchema>

export const ResourceConflictExceptionSchema = Type.Any()

export type ResourceConflictException = Static<typeof ResourceConflictExceptionSchema>

export const DeviceMethodSchema = Type.Object({
  DeviceType: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The type of the device, such as "button".' }),
    ]),
  ),
  MethodName: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the method applicable to the deviceType.' }),
    ]),
  ),
})

export type DeviceMethod = Static<typeof DeviceMethodSchema>

export const ListOfDeviceMethodSchema = Type.Array(DeviceMethodSchema)

export type ListOfDeviceMethod = Static<typeof ListOfDeviceMethodSchema>

export const GetDeviceMethodsResponseSchema = Type.Object({
  DeviceMethods: Type.Optional(
    Type.Intersect([
      ListOfDeviceMethodSchema,
      Type.Any({ description: 'List of available device APIs.' }),
    ]),
  ),
})

export type GetDeviceMethodsResponse = Static<typeof GetDeviceMethodsResponseSchema>

export const InitiateDeviceClaimResponseSchema = Type.Object({
  State: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: "The device's final claim state." })]),
  ),
})

export type InitiateDeviceClaimResponse = Static<typeof InitiateDeviceClaimResponseSchema>

export const InvokeDeviceMethodResponseSchema = Type.Object({
  DeviceMethodResponse: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A JSON encoded string containing the device method response.' }),
    ]),
  ),
})

export type InvokeDeviceMethodResponse = Static<typeof InvokeDeviceMethodResponseSchema>

export const RangeNotSatisfiableExceptionSchema = Type.Any()

export type RangeNotSatisfiableException = Static<typeof RangeNotSatisfiableExceptionSchema>

export const AttributesSchema = Type.Object({})

export type Attributes = Static<typeof AttributesSchema>

export const DeviceSchema = Type.Object({
  Attributes: Type.Optional(
    Type.Intersect([
      AttributesSchema,
      Type.Any({
        description: 'The user specified attributes associated with the device for an event.',
      }),
    ]),
  ),
  DeviceId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier of the device.' }),
    ]),
  ),
  Type: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'The device type, such as "button".' })]),
  ),
})

export type Device = Static<typeof DeviceSchema>

export const DeviceEventSchema = Type.Object({
  Device: Type.Optional(
    Type.Intersect([
      DeviceSchema,
      Type.Any({ description: 'An object representing the device associated with the event.' }),
    ]),
  ),
  StdEvent: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'A serialized JSON object representing the device-type specific event.',
      }),
    ]),
  ),
})

export type DeviceEvent = Static<typeof DeviceEventSchema>

export const ListOfDeviceEventSchema = Type.Array(DeviceEventSchema)

export type ListOfDeviceEvent = Static<typeof ListOfDeviceEventSchema>

export const ListDeviceEventsResponseSchema = Type.Object({
  Events: Type.Optional(
    Type.Intersect([
      ListOfDeviceEventSchema,
      Type.Any({
        description:
          'An array of zero or more elements describing the event(s) associated with the\n device.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The token to retrieve the next set of results.' }),
    ]),
  ),
})

export type ListDeviceEventsResponse = Static<typeof ListDeviceEventsResponseSchema>

export const ListOfDeviceDescriptionSchema = Type.Array(DeviceDescriptionSchema)

export type ListOfDeviceDescription = Static<typeof ListOfDeviceDescriptionSchema>

export const ListDevicesResponseSchema = Type.Object({
  Devices: Type.Optional(
    Type.Intersect([
      ListOfDeviceDescriptionSchema,
      Type.Any({ description: 'A list of devices.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The token to retrieve the next set of results.' }),
    ]),
  ),
})

export type ListDevicesResponse = Static<typeof ListDevicesResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  Tags: Type.Optional(
    Type.Intersect([
      MapOfStringSchema,
      Type.Any({
        description:
          '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
      }),
    ]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const UnclaimDeviceResponseSchema = Type.Object({
  State: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: "The device's final claim state." })]),
  ),
})

export type UnclaimDeviceResponse = Static<typeof UnclaimDeviceResponseSchema>

export const UpdateDeviceStateResponseSchema = Type.Object({})

export type UpdateDeviceStateResponse = Static<typeof UpdateDeviceStateResponseSchema>

export const ClaimDevicesByClaimCodeRequestSchema = Type.Object({})

export type ClaimDevicesByClaimCodeRequest = Static<typeof ClaimDevicesByClaimCodeRequestSchema>

export const DescribeDeviceRequestSchema = Type.Object({})

export type DescribeDeviceRequest = Static<typeof DescribeDeviceRequestSchema>

export const FinalizeDeviceClaimRequestSchema = Type.Object({
  Tags: Type.Optional(
    Type.Intersect([
      MapOfStringSchema,
      Type.Any({
        description:
          '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
      }),
    ]),
  ),
})

export type FinalizeDeviceClaimRequest = Static<typeof FinalizeDeviceClaimRequestSchema>

export const GetDeviceMethodsRequestSchema = Type.Object({})

export type GetDeviceMethodsRequest = Static<typeof GetDeviceMethodsRequestSchema>

export const InitiateDeviceClaimRequestSchema = Type.Object({})

export type InitiateDeviceClaimRequest = Static<typeof InitiateDeviceClaimRequestSchema>

export const InvokeDeviceMethodRequestSchema = Type.Object({
  DeviceMethod: Type.Optional(
    Type.Intersect([DeviceMethodSchema, Type.Any({ description: 'The device method to invoke.' })]),
  ),
  DeviceMethodParameters: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'A JSON encoded string containing the device method request parameters.',
      }),
    ]),
  ),
})

export type InvokeDeviceMethodRequest = Static<typeof InvokeDeviceMethodRequestSchema>

export const TimestampIso8601Schema = Type.String({ format: 'date-time' })

export type TimestampIso8601 = Static<typeof TimestampIso8601Schema>

export const MaxResultsSchema = Type.Integer({ minimum: 1, maximum: 250 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListDeviceEventsRequestSchema = Type.Object({})

export type ListDeviceEventsRequest = Static<typeof ListDeviceEventsRequestSchema>

export const ListDevicesRequestSchema = Type.Object({})

export type ListDevicesRequest = Static<typeof ListDevicesRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object({})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagResourceRequestSchema = Type.Object({
  Tags: Type.Intersect([
    MapOfStringSchema,
    Type.Any({
      description:
        '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
    }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UnclaimDeviceRequestSchema = Type.Object({})

export type UnclaimDeviceRequest = Static<typeof UnclaimDeviceRequestSchema>

export const ListOfStringSchema = Type.Array(StringSchema)

export type ListOfString = Static<typeof ListOfStringSchema>

export const UntagResourceRequestSchema = Type.Object({})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDeviceStateRequestSchema = Type.Object({
  Enabled: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: 'If true, the device is enabled. If false, the device is\n disabled.',
      }),
    ]),
  ),
})

export type UpdateDeviceStateRequest = Static<typeof UpdateDeviceStateRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
