import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringMin12Max40Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type StringMin12Max40 = typeof StringMin12Max40Schema.infer

export const IntegerSchema = type('number.integer')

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
})

export type ClaimDevicesByClaimCodeResponse = typeof ClaimDevicesByClaimCodeResponseSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown')

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const DeviceAttributesSchema = type({ '[string]': StringSchema }).describe(
  '\n DeviceAttributes is a string-to-string map specified by the user.',
)

export type DeviceAttributes = typeof DeviceAttributesSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const DoubleMin0Max100Schema = type('number')

export type DoubleMin0Max100 = typeof DoubleMin0Max100Schema.infer

export const MapOfStringSchema = type({ '[string]': StringSchema })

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
})

export type DeviceDescription = typeof DeviceDescriptionSchema.infer

export const DescribeDeviceResponseSchema = type({
  'DeviceDescription?': type(DeviceDescriptionSchema).and(
    type('unknown').describe('Device details.'),
  ),
})

export type DescribeDeviceResponse = typeof DescribeDeviceResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const FinalizeDeviceClaimResponseSchema = type({
  'State?': type(StringSchema).and(type('unknown').describe("The device's final claim state.")),
})

export type FinalizeDeviceClaimResponse = typeof FinalizeDeviceClaimResponseSchema.infer

export const PreconditionFailedExceptionSchema = type('unknown')

export type PreconditionFailedException = typeof PreconditionFailedExceptionSchema.infer

export const ResourceConflictExceptionSchema = type('unknown')

export type ResourceConflictException = typeof ResourceConflictExceptionSchema.infer

export const DeviceMethodSchema = type({
  'DeviceType?': type(StringSchema).and(
    type('unknown').describe('The type of the device, such as "button".'),
  ),
  'MethodName?': type(StringSchema).and(
    type('unknown').describe('The name of the method applicable to the deviceType.'),
  ),
})

export type DeviceMethod = typeof DeviceMethodSchema.infer

export const ListOfDeviceMethodSchema = type(DeviceMethodSchema).array()

export type ListOfDeviceMethod = typeof ListOfDeviceMethodSchema.infer

export const GetDeviceMethodsResponseSchema = type({
  'DeviceMethods?': type(ListOfDeviceMethodSchema).and(
    type('unknown').describe('List of available device APIs.'),
  ),
})

export type GetDeviceMethodsResponse = typeof GetDeviceMethodsResponseSchema.infer

export const InitiateDeviceClaimResponseSchema = type({
  'State?': type(StringSchema).and(type('unknown').describe("The device's final claim state.")),
})

export type InitiateDeviceClaimResponse = typeof InitiateDeviceClaimResponseSchema.infer

export const InvokeDeviceMethodResponseSchema = type({
  'DeviceMethodResponse?': type(StringSchema).and(
    type('unknown').describe('A JSON encoded string containing the device method response.'),
  ),
})

export type InvokeDeviceMethodResponse = typeof InvokeDeviceMethodResponseSchema.infer

export const RangeNotSatisfiableExceptionSchema = type('unknown')

export type RangeNotSatisfiableException = typeof RangeNotSatisfiableExceptionSchema.infer

export const AttributesSchema = type({})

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
})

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
})

export type DeviceEvent = typeof DeviceEventSchema.infer

export const ListOfDeviceEventSchema = type(DeviceEventSchema).array()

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
})

export type ListDeviceEventsResponse = typeof ListDeviceEventsResponseSchema.infer

export const ListOfDeviceDescriptionSchema = type(DeviceDescriptionSchema).array()

export type ListOfDeviceDescription = typeof ListOfDeviceDescriptionSchema.infer

export const ListDevicesResponseSchema = type({
  'Devices?': type(ListOfDeviceDescriptionSchema).and(
    type('unknown').describe('A list of devices.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token to retrieve the next set of results.'),
  ),
})

export type ListDevicesResponse = typeof ListDevicesResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const UnclaimDeviceResponseSchema = type({
  'State?': type(StringSchema).and(type('unknown').describe("The device's final claim state.")),
})

export type UnclaimDeviceResponse = typeof UnclaimDeviceResponseSchema.infer

export const UpdateDeviceStateResponseSchema = type({})

export type UpdateDeviceStateResponse = typeof UpdateDeviceStateResponseSchema.infer

export const ClaimDevicesByClaimCodeRequestSchema = type({})

export type ClaimDevicesByClaimCodeRequest = typeof ClaimDevicesByClaimCodeRequestSchema.infer

export const DescribeDeviceRequestSchema = type({})

export type DescribeDeviceRequest = typeof DescribeDeviceRequestSchema.infer

export const FinalizeDeviceClaimRequestSchema = type({
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe(
      '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
    ),
  ),
})

export type FinalizeDeviceClaimRequest = typeof FinalizeDeviceClaimRequestSchema.infer

export const GetDeviceMethodsRequestSchema = type({})

export type GetDeviceMethodsRequest = typeof GetDeviceMethodsRequestSchema.infer

export const InitiateDeviceClaimRequestSchema = type({})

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
})

export type InvokeDeviceMethodRequest = typeof InvokeDeviceMethodRequestSchema.infer

export const TimestampIso8601Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampIso8601 = typeof TimestampIso8601Schema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 250')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListDeviceEventsRequestSchema = type({})

export type ListDeviceEventsRequest = typeof ListDeviceEventsRequestSchema.infer

export const ListDevicesRequestSchema = type({})

export type ListDevicesRequest = typeof ListDevicesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(MapOfStringSchema).and(
    type('unknown').describe(
      '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UnclaimDeviceRequestSchema = type({})

export type UnclaimDeviceRequest = typeof UnclaimDeviceRequestSchema.infer

export const ListOfStringSchema = type(StringSchema).array()

export type ListOfString = typeof ListOfStringSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDeviceStateRequestSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('If true, the device is enabled. If false, the device is\n disabled.'),
  ),
})

export type UpdateDeviceStateRequest = typeof UpdateDeviceStateRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const putClaimsClaimCodeHandler = defineHandler({
  param: { '~standard': type({ claimCode: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ClaimDevicesByClaimCodeResponseSchema['~standard'] },
})

export const getDevicesDeviceIdHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeDeviceResponseSchema['~standard'] },
})

export const putDevicesDeviceIdFinalizeClaimHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'tags?': type({ '[string]': StringSchema }).describe(
        '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
      ),
    })['~standard'],
  },
  response: { '~standard': FinalizeDeviceClaimResponseSchema['~standard'] },
})

export const getDevicesDeviceIdMethodsHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDeviceMethodsResponseSchema['~standard'] },
})

export const postDevicesDeviceIdMethodsHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'deviceMethod?': type({
        'DeviceType?': type(StringSchema).and(
          type('unknown').describe('The type of the device, such as "button".'),
        ),
        'MethodName?': type(StringSchema).and(
          type('unknown').describe('The name of the method applicable to the deviceType.'),
        ),
      }).describe('The device method to invoke.'),
      'deviceMethodParameters?': type('string').describe(
        'A JSON encoded string containing the device method request parameters.',
      ),
    })['~standard'],
  },
  response: { '~standard': InvokeDeviceMethodResponseSchema['~standard'] },
})

export const putDevicesDeviceIdInitiateClaimHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': InitiateDeviceClaimResponseSchema['~standard'] },
})

export const getDevicesDeviceIdEventsFromTimeStampToTimeStampHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      fromTimeStamp: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
      toTimeStamp: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDeviceEventsResponseSchema['~standard'] },
})

export const getDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'deviceType?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDevicesResponseSchema['~standard'] },
})

export const putDevicesDeviceIdUnclaimHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UnclaimDeviceResponseSchema['~standard'] },
})

export const putDevicesDeviceIdStateHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'enabled?': type('boolean').describe(
        'If true, the device is enabled. If false, the device is\n disabled.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateDeviceStateResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': StringSchema }).describe(
        '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
      ),
    })['~standard'],
  },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ 'resource-arn': 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})
