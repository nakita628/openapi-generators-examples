import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringMin12Max40Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(40)),
  v.metadata({ ref: '__stringMin12Max40' }),
)

export type StringMin12Max40 = v.InferOutput<typeof StringMin12Max40Schema>

export const IntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: '__integer' }),
)

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ClaimDevicesByClaimCodeResponseSchema = v.pipe(
  v.partial(
    v.object({
      ClaimCode: v.intersect([
        StringMin12Max40Schema,
        v.pipe(v.any(), v.description('The claim code provided by the device manufacturer.')),
      ]),
      Total: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of devices associated with the claim code that has been processed in\n the claim request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ClaimDevicesByClaimCodeResponse' }),
)

export type ClaimDevicesByClaimCodeResponse = v.InferOutput<
  typeof ClaimDevicesByClaimCodeResponseSchema
>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalFailureException' }),
)

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const ForbiddenExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ForbiddenException' }))

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: '__string' }))

export type String = v.InferOutput<typeof StringSchema>

export const DeviceAttributesSchema = v.pipe(
  v.pipe(
    v.record(v.string(), StringSchema),
    v.description('\n DeviceAttributes is a string-to-string map specified by the user.'),
  ),
  v.metadata({ ref: 'DeviceAttributes' }),
)

export type DeviceAttributes = v.InferOutput<typeof DeviceAttributesSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: '__boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const DoubleMin0Max100Schema = v.pipe(v.number(), v.metadata({ ref: '__doubleMin0Max100' }))

export type DoubleMin0Max100 = v.InferOutput<typeof DoubleMin0Max100Schema>

export const MapOfStringSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: '__mapOf__string' }),
)

export type MapOfString = v.InferOutput<typeof MapOfStringSchema>

export const DeviceDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the device.'))]),
      Attributes: v.intersect([
        DeviceAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of zero or more elements of DeviceAttribute objects providing\n user specified device attributes.',
          ),
        ),
      ]),
      DeviceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the device.')),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean value indicating whether or not the device is enabled.'),
        ),
      ]),
      RemainingLife: v.intersect([
        DoubleMin0Max100Schema,
        v.pipe(
          v.any(),
          v.description(
            'A value between 0 and 1 inclusive, representing the fraction of life remaining for the\n device.',
          ),
        ),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The type of the device, such as "button".')),
      ]),
      Tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description('The tags currently associated with the AWS IoT 1-Click device.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeviceDescription' }),
)

export type DeviceDescription = v.InferOutput<typeof DeviceDescriptionSchema>

export const DescribeDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      DeviceDescription: v.intersect([
        DeviceDescriptionSchema,
        v.pipe(v.any(), v.description('Device details.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDeviceResponse' }),
)

export type DescribeDeviceResponse = v.InferOutput<typeof DescribeDeviceResponseSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const FinalizeDeviceClaimResponseSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The device's final claim state.")),
      ]),
    }),
  ),
  v.metadata({ ref: 'FinalizeDeviceClaimResponse' }),
)

export type FinalizeDeviceClaimResponse = v.InferOutput<typeof FinalizeDeviceClaimResponseSchema>

export const PreconditionFailedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PreconditionFailedException' }),
)

export type PreconditionFailedException = v.InferOutput<typeof PreconditionFailedExceptionSchema>

export const ResourceConflictExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceConflictException' }),
)

export type ResourceConflictException = v.InferOutput<typeof ResourceConflictExceptionSchema>

export const DeviceMethodSchema = v.pipe(
  v.partial(
    v.object({
      DeviceType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The type of the device, such as "button".')),
      ]),
      MethodName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the method applicable to the deviceType.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeviceMethod' }),
)

export type DeviceMethod = v.InferOutput<typeof DeviceMethodSchema>

export const ListOfDeviceMethodSchema = v.pipe(
  v.array(DeviceMethodSchema),
  v.metadata({ ref: '__listOfDeviceMethod' }),
)

export type ListOfDeviceMethod = v.InferOutput<typeof ListOfDeviceMethodSchema>

export const GetDeviceMethodsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DeviceMethods: v.intersect([
        ListOfDeviceMethodSchema,
        v.pipe(v.any(), v.description('List of available device APIs.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDeviceMethodsResponse' }),
)

export type GetDeviceMethodsResponse = v.InferOutput<typeof GetDeviceMethodsResponseSchema>

export const InitiateDeviceClaimResponseSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The device's final claim state.")),
      ]),
    }),
  ),
  v.metadata({ ref: 'InitiateDeviceClaimResponse' }),
)

export type InitiateDeviceClaimResponse = v.InferOutput<typeof InitiateDeviceClaimResponseSchema>

export const InvokeDeviceMethodResponseSchema = v.pipe(
  v.partial(
    v.object({
      DeviceMethodResponse: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A JSON encoded string containing the device method response.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'InvokeDeviceMethodResponse' }),
)

export type InvokeDeviceMethodResponse = v.InferOutput<typeof InvokeDeviceMethodResponseSchema>

export const RangeNotSatisfiableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RangeNotSatisfiableException' }),
)

export type RangeNotSatisfiableException = v.InferOutput<typeof RangeNotSatisfiableExceptionSchema>

export const AttributesSchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'Attributes' }))

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const DeviceSchema = v.pipe(
  v.partial(
    v.object({
      Attributes: v.intersect([
        AttributesSchema,
        v.pipe(
          v.any(),
          v.description('The user specified attributes associated with the device for an event.'),
        ),
      ]),
      DeviceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the device.')),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The device type, such as "button".')),
      ]),
    }),
  ),
  v.metadata({ ref: 'Device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const DeviceEventSchema = v.pipe(
  v.partial(
    v.object({
      Device: v.intersect([
        DeviceSchema,
        v.pipe(
          v.any(),
          v.description('An object representing the device associated with the event.'),
        ),
      ]),
      StdEvent: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A serialized JSON object representing the device-type specific event.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeviceEvent' }),
)

export type DeviceEvent = v.InferOutput<typeof DeviceEventSchema>

export const ListOfDeviceEventSchema = v.pipe(
  v.array(DeviceEventSchema),
  v.metadata({ ref: '__listOfDeviceEvent' }),
)

export type ListOfDeviceEvent = v.InferOutput<typeof ListOfDeviceEventSchema>

export const ListDeviceEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Events: v.intersect([
        ListOfDeviceEventSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of zero or more elements describing the event(s) associated with the\n device.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to retrieve the next set of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDeviceEventsResponse' }),
)

export type ListDeviceEventsResponse = v.InferOutput<typeof ListDeviceEventsResponseSchema>

export const ListOfDeviceDescriptionSchema = v.pipe(
  v.array(DeviceDescriptionSchema),
  v.metadata({ ref: '__listOfDeviceDescription' }),
)

export type ListOfDeviceDescription = v.InferOutput<typeof ListOfDeviceDescriptionSchema>

export const ListDevicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Devices: v.intersect([
        ListOfDeviceDescriptionSchema,
        v.pipe(v.any(), v.description('A list of devices.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token to retrieve the next set of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDevicesResponse' }),
)

export type ListDevicesResponse = v.InferOutput<typeof ListDevicesResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const UnclaimDeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The device's final claim state.")),
      ]),
    }),
  ),
  v.metadata({ ref: 'UnclaimDeviceResponse' }),
)

export type UnclaimDeviceResponse = v.InferOutput<typeof UnclaimDeviceResponseSchema>

export const UpdateDeviceStateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDeviceStateResponse' }),
)

export type UpdateDeviceStateResponse = v.InferOutput<typeof UpdateDeviceStateResponseSchema>

export const ClaimDevicesByClaimCodeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ClaimDevicesByClaimCodeRequest' }),
)

export type ClaimDevicesByClaimCodeRequest = v.InferOutput<
  typeof ClaimDevicesByClaimCodeRequestSchema
>

export const DescribeDeviceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeDeviceRequest' }),
)

export type DescribeDeviceRequest = v.InferOutput<typeof DescribeDeviceRequestSchema>

export const FinalizeDeviceClaimRequestSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        MapOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'FinalizeDeviceClaimRequest' }),
)

export type FinalizeDeviceClaimRequest = v.InferOutput<typeof FinalizeDeviceClaimRequestSchema>

export const GetDeviceMethodsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDeviceMethodsRequest' }),
)

export type GetDeviceMethodsRequest = v.InferOutput<typeof GetDeviceMethodsRequestSchema>

export const InitiateDeviceClaimRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'InitiateDeviceClaimRequest' }),
)

export type InitiateDeviceClaimRequest = v.InferOutput<typeof InitiateDeviceClaimRequestSchema>

export const InvokeDeviceMethodRequestSchema = v.pipe(
  v.partial(
    v.object({
      DeviceMethod: v.intersect([
        DeviceMethodSchema,
        v.pipe(v.any(), v.description('The device method to invoke.')),
      ]),
      DeviceMethodParameters: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A JSON encoded string containing the device method request parameters.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'InvokeDeviceMethodRequest' }),
)

export type InvokeDeviceMethodRequest = v.InferOutput<typeof InvokeDeviceMethodRequestSchema>

export const TimestampIso8601Schema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: '__timestampIso8601' }),
)

export type TimestampIso8601 = v.InferOutput<typeof TimestampIso8601Schema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListDeviceEventsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDeviceEventsRequest' }),
)

export type ListDeviceEventsRequest = v.InferOutput<typeof ListDeviceEventsRequestSchema>

export const ListDevicesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDevicesRequest' }),
)

export type ListDevicesRequest = v.InferOutput<typeof ListDevicesRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UnclaimDeviceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UnclaimDeviceRequest' }),
)

export type UnclaimDeviceRequest = v.InferOutput<typeof UnclaimDeviceRequestSchema>

export const ListOfStringSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: '__listOf__string' }),
)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDeviceStateRequestSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('If true, the device is enabled. If false, the device is\n disabled.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDeviceStateRequest' }),
)

export type UpdateDeviceStateRequest = v.InferOutput<typeof UpdateDeviceStateRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
