import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const StringMin12Max40Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .configure({ ref: '__stringMin12Max40' })

export type StringMin12Max40 = typeof StringMin12Max40Schema.infer

export const IntegerSchema = type('number.integer').configure({ ref: '__integer' })

export type Integer = typeof IntegerSchema.infer

export const ClaimDevicesByClaimCodeResponseSchema = type({
  'ClaimCode?': type(StringMin12Max40Schema).and(
    type('unknown').describe('The claim code provided by the device manufacturer.'),
  ),
  'Total?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of devices associated with the claim code that has been processed in\n the claim request.',
    ),
  ),
}).configure({ ref: 'ClaimDevicesByClaimCodeResponse' })

export type ClaimDevicesByClaimCodeResponse = typeof ClaimDevicesByClaimCodeResponseSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown').configure({
  ref: 'InternalFailureException',
})

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown').configure({ ref: 'ForbiddenException' })

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const StringSchema = type('string').configure({ ref: '__string' })

export type String = typeof StringSchema.infer

export const DeviceAttributesSchema = type({ '[string]': StringSchema })
  .describe('\n DeviceAttributes is a string-to-string map specified by the user.')
  .configure({ ref: 'DeviceAttributes' })

export type DeviceAttributes = typeof DeviceAttributesSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: '__boolean' })

export type Boolean = typeof BooleanSchema.infer

export const DoubleMin0Max100Schema = type('number').configure({ ref: '__doubleMin0Max100' })

export type DoubleMin0Max100 = typeof DoubleMin0Max100Schema.infer

export const MapOfStringSchema = type({ '[string]': StringSchema }).configure({
  ref: '__mapOf__string',
})

export type MapOfString = typeof MapOfStringSchema.infer

export const DeviceDescriptionSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the device.')),
  'Attributes?': type(DeviceAttributesSchema).and(
    type('unknown').describe(
      'An array of zero or more elements of DeviceAttribute objects providing\n user specified device attributes.',
    ),
  ),
  'DeviceId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier of the device.'),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('A Boolean value indicating whether or not the device is enabled.'),
  ),
  'RemainingLife?': type(DoubleMin0Max100Schema).and(
    type('unknown').describe(
      'A value between 0 and 1 inclusive, representing the fraction of life remaining for the\n device.',
    ),
  ),
  'Type?': type(StringSchema).and(
    type('unknown').describe('The type of the device, such as "button".'),
  ),
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe('The tags currently associated with the AWS IoT 1-Click device.'),
  ),
}).configure({ ref: 'DeviceDescription' })

export type DeviceDescription = typeof DeviceDescriptionSchema.infer

export const DescribeDeviceResponseSchema = type({
  'DeviceDescription?': type(DeviceDescriptionSchema).and(
    type('unknown').describe('Device details.'),
  ),
}).configure({ ref: 'DescribeDeviceResponse' })

export type DescribeDeviceResponse = typeof DescribeDeviceResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const FinalizeDeviceClaimResponseSchema = type({
  'State?': type(StringSchema).and(type('unknown').describe("The device's final claim state.")),
}).configure({ ref: 'FinalizeDeviceClaimResponse' })

export type FinalizeDeviceClaimResponse = typeof FinalizeDeviceClaimResponseSchema.infer

export const PreconditionFailedExceptionSchema = type('unknown').configure({
  ref: 'PreconditionFailedException',
})

export type PreconditionFailedException = typeof PreconditionFailedExceptionSchema.infer

export const ResourceConflictExceptionSchema = type('unknown').configure({
  ref: 'ResourceConflictException',
})

export type ResourceConflictException = typeof ResourceConflictExceptionSchema.infer

export const DeviceMethodSchema = type({
  'DeviceType?': type(StringSchema).and(
    type('unknown').describe('The type of the device, such as "button".'),
  ),
  'MethodName?': type(StringSchema).and(
    type('unknown').describe('The name of the method applicable to the deviceType.'),
  ),
}).configure({ ref: 'DeviceMethod' })

export type DeviceMethod = typeof DeviceMethodSchema.infer

export const ListOfDeviceMethodSchema = type(DeviceMethodSchema)
  .array()
  .configure({ ref: '__listOfDeviceMethod' })

export type ListOfDeviceMethod = typeof ListOfDeviceMethodSchema.infer

export const GetDeviceMethodsResponseSchema = type({
  'DeviceMethods?': type(ListOfDeviceMethodSchema).and(
    type('unknown').describe('List of available device APIs.'),
  ),
}).configure({ ref: 'GetDeviceMethodsResponse' })

export type GetDeviceMethodsResponse = typeof GetDeviceMethodsResponseSchema.infer

export const InitiateDeviceClaimResponseSchema = type({
  'State?': type(StringSchema).and(type('unknown').describe("The device's final claim state.")),
}).configure({ ref: 'InitiateDeviceClaimResponse' })

export type InitiateDeviceClaimResponse = typeof InitiateDeviceClaimResponseSchema.infer

export const InvokeDeviceMethodResponseSchema = type({
  'DeviceMethodResponse?': type(StringSchema).and(
    type('unknown').describe('A JSON encoded string containing the device method response.'),
  ),
}).configure({ ref: 'InvokeDeviceMethodResponse' })

export type InvokeDeviceMethodResponse = typeof InvokeDeviceMethodResponseSchema.infer

export const RangeNotSatisfiableExceptionSchema = type('unknown').configure({
  ref: 'RangeNotSatisfiableException',
})

export type RangeNotSatisfiableException = typeof RangeNotSatisfiableExceptionSchema.infer

export const AttributesSchema = type({}).configure({ ref: 'Attributes' })

export type Attributes = typeof AttributesSchema.infer

export const DeviceSchema = type({
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe(
      'The user specified attributes associated with the device for an event.',
    ),
  ),
  'DeviceId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier of the device.'),
  ),
  'Type?': type(StringSchema).and(type('unknown').describe('The device type, such as "button".')),
}).configure({ ref: 'Device' })

export type Device = typeof DeviceSchema.infer

export const DeviceEventSchema = type({
  'Device?': type(DeviceSchema).and(
    type('unknown').describe('An object representing the device associated with the event.'),
  ),
  'StdEvent?': type(StringSchema).and(
    type('unknown').describe(
      'A serialized JSON object representing the device-type specific event.',
    ),
  ),
}).configure({ ref: 'DeviceEvent' })

export type DeviceEvent = typeof DeviceEventSchema.infer

export const ListOfDeviceEventSchema = type(DeviceEventSchema)
  .array()
  .configure({ ref: '__listOfDeviceEvent' })

export type ListOfDeviceEvent = typeof ListOfDeviceEventSchema.infer

export const ListDeviceEventsResponseSchema = type({
  'Events?': type(ListOfDeviceEventSchema).and(
    type('unknown').describe(
      'An array of zero or more elements describing the event(s) associated with the\n device.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to retrieve the next set of results.'),
  ),
}).configure({ ref: 'ListDeviceEventsResponse' })

export type ListDeviceEventsResponse = typeof ListDeviceEventsResponseSchema.infer

export const ListOfDeviceDescriptionSchema = type(DeviceDescriptionSchema)
  .array()
  .configure({ ref: '__listOfDeviceDescription' })

export type ListOfDeviceDescription = typeof ListOfDeviceDescriptionSchema.infer

export const ListDevicesResponseSchema = type({
  'Devices?': type(ListOfDeviceDescriptionSchema).and(
    type('unknown').describe('A list of devices.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to retrieve the next set of results.'),
  ),
}).configure({ ref: 'ListDevicesResponse' })

export type ListDevicesResponse = typeof ListDevicesResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const UnclaimDeviceResponseSchema = type({
  'State?': type(StringSchema).and(type('unknown').describe("The device's final claim state.")),
}).configure({ ref: 'UnclaimDeviceResponse' })

export type UnclaimDeviceResponse = typeof UnclaimDeviceResponseSchema.infer

export const UpdateDeviceStateResponseSchema = type({}).configure({
  ref: 'UpdateDeviceStateResponse',
})

export type UpdateDeviceStateResponse = typeof UpdateDeviceStateResponseSchema.infer

export const ClaimDevicesByClaimCodeRequestSchema = type({}).configure({
  ref: 'ClaimDevicesByClaimCodeRequest',
})

export type ClaimDevicesByClaimCodeRequest = typeof ClaimDevicesByClaimCodeRequestSchema.infer

export const DescribeDeviceRequestSchema = type({}).configure({ ref: 'DescribeDeviceRequest' })

export type DescribeDeviceRequest = typeof DescribeDeviceRequestSchema.infer

export const FinalizeDeviceClaimRequestSchema = type({
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
    ),
  ),
}).configure({ ref: 'FinalizeDeviceClaimRequest' })

export type FinalizeDeviceClaimRequest = typeof FinalizeDeviceClaimRequestSchema.infer

export const GetDeviceMethodsRequestSchema = type({}).configure({ ref: 'GetDeviceMethodsRequest' })

export type GetDeviceMethodsRequest = typeof GetDeviceMethodsRequestSchema.infer

export const InitiateDeviceClaimRequestSchema = type({}).configure({
  ref: 'InitiateDeviceClaimRequest',
})

export type InitiateDeviceClaimRequest = typeof InitiateDeviceClaimRequestSchema.infer

export const InvokeDeviceMethodRequestSchema = type({
  'DeviceMethod?': type(DeviceMethodSchema).and(
    type('unknown').describe('The device method to invoke.'),
  ),
  'DeviceMethodParameters?': type(StringSchema).and(
    type('unknown').describe(
      'A JSON encoded string containing the device method request parameters.',
    ),
  ),
}).configure({ ref: 'InvokeDeviceMethodRequest' })

export type InvokeDeviceMethodRequest = typeof InvokeDeviceMethodRequestSchema.infer

export const TimestampIso8601Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: '__timestampIso8601' })

export type TimestampIso8601 = typeof TimestampIso8601Schema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 250').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const ListDeviceEventsRequestSchema = type({}).configure({ ref: 'ListDeviceEventsRequest' })

export type ListDeviceEventsRequest = typeof ListDeviceEventsRequestSchema.infer

export const ListDevicesRequestSchema = type({}).configure({ ref: 'ListDevicesRequest' })

export type ListDevicesRequest = typeof ListDevicesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(MapOfStringSchema).and(
    type('unknown').describe(
      '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
    ),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UnclaimDeviceRequestSchema = type({}).configure({ ref: 'UnclaimDeviceRequest' })

export type UnclaimDeviceRequest = typeof UnclaimDeviceRequestSchema.infer

export const ListOfStringSchema = type(StringSchema).array().configure({ ref: '__listOf__string' })

export type ListOfString = typeof ListOfStringSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDeviceStateRequestSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('If true, the device is enabled. If false, the device is\n disabled.'),
  ),
}).configure({ ref: 'UpdateDeviceStateRequest' })

export type UpdateDeviceStateRequest = typeof UpdateDeviceStateRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
