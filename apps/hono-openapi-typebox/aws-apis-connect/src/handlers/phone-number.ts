import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ClaimPhoneNumberResponseSchema,
  TagValueSchema,
  IdempotencyExceptionSchema,
  ResourceInUseExceptionSchema,
  DescribePhoneNumberResponseSchema,
  PhoneNumberTypeSchema,
  PhoneNumberCountryCodeSchema,
  ListPhoneNumbersV2ResponseSchema,
  SearchAvailablePhoneNumbersResponseSchema,
  UpdatePhoneNumberResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const phoneNumberHandler = new Hono()
  .put(
    '/phone-number/:PhoneNumberId/contact-flow',
    describeRoute({
      operationId: 'AssociatePhoneNumberContactFlow',
      description:
        '<p>Associates a flow with a phone number claimed to your Amazon Connect instance.</p> <important> <p>If the number is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>PhoneNumberId</code> URI request parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ PhoneNumberId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          InstanceId: Type.String({
            minLength: 1,
            maxLength: 100,
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
          ContactFlowId: Type.String({
            maxLength: 500,
            description: 'The identifier of the flow.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone-number/claim',
    describeRoute({
      operationId: 'ClaimPhoneNumber',
      description:
        '<p>Claims an available phone number to your Amazon Connect instance or traffic distribution group. You can call this API only in the same Amazon Web Services Region where the Amazon Connect instance or traffic distribution group was created.</p> <p>For more information about how to use this operation, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/claim-phone-number.html">Claim a phone number in your country</a> and <a href="https://docs.aws.amazon.com/connect/latest/adminguide/claim-phone-numbers-traffic-distribution-groups.html">Claim phone numbers to traffic distribution groups</a> in the <i>Amazon Connect Administrator Guide</i>. </p> <important> <p>You can call the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_SearchAvailablePhoneNumbers.html">SearchAvailablePhoneNumbers</a> API for available phone numbers that you can claim. Call the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> API to verify the status of a previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimPhoneNumber.html">ClaimPhoneNumber</a> operation.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ClaimPhoneNumberResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'IdempotencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IdempotencyExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          TargetArn: Type.String({
            description:
              'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
          }),
          PhoneNumber: Type.String({
            pattern: '\\\\+[1-9]\\\\d{1,14}$',
            description:
              'The phone number you want to claim. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
          }),
          PhoneNumberDescription: Type.Optional(
            Type.String({
              pattern: '^[\\W\\S_]*',
              minLength: 0,
              maxLength: 500,
              description: 'The description of the phone number.',
            }),
          ),
          Tags: Type.Optional(
            Type.Record(Type.String(), TagValueSchema, {
              minProperties: 1,
              maxProperties: 50,
              description:
                'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            }),
          ),
          ClientToken: Type.Optional(
            Type.String({
              maxLength: 500,
              description:
                '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p> <p>Pattern: <code>^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$</code> </p>',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone-number/:PhoneNumberId',
    describeRoute({
      operationId: 'DescribePhoneNumber',
      description:
        '<p>Gets details and status of a phone number that’s claimed to your Amazon Connect instance or traffic distribution group.</p> <important> <p>If the number is claimed to a traffic distribution group, and you are calling in the Amazon Web Services Region where the traffic distribution group was created, you can use either a phone number ARN or UUID value for the <code>PhoneNumberId</code> URI request parameter. However, if the number is claimed to a traffic distribution group and you are calling this API in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribePhoneNumberResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ PhoneNumberId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/phone-number/:PhoneNumberId',
    describeRoute({
      operationId: 'UpdatePhoneNumber',
      description:
        '<p>Updates your claimed phone number from its current Amazon Connect instance or traffic distribution group to another Amazon Connect instance or traffic distribution group in the same Amazon Web Services Region.</p> <important> <p>You can call <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> API to verify the status of a previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation.</p> </important>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdatePhoneNumberResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ResourceInUseException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceInUseExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'IdempotencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IdempotencyExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ PhoneNumberId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          TargetArn: Type.String({
            description:
              'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
          }),
          ClientToken: Type.Optional(
            Type.String({
              maxLength: 500,
              description:
                'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone-number/:PhoneNumberId',
    describeRoute({
      operationId: 'ReleasePhoneNumber',
      description:
        '<p>Releases a phone number previously claimed to an Amazon Connect instance or traffic distribution group. You can call this API only in the Amazon Web Services Region where the number was claimed.</p> <important> <p>To release phone numbers from a traffic distribution group, use the <code>ReleasePhoneNumber</code> API, not the Amazon Connect console.</p> <p>After releasing a phone number, the phone number enters into a cooldown period of 30 days. It cannot be searched for or claimed again until the period has ended. If you accidentally release a phone number, contact Amazon Web Services Support.</p> </important>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ResourceInUseException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceInUseExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'IdempotencyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IdempotencyExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ PhoneNumberId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ clientToken: Type.Optional(Type.String({ maxLength: 500 })) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone-number/:PhoneNumberId/contact-flow#instanceId',
    describeRoute({
      operationId: 'DisassociatePhoneNumberContactFlow',
      description:
        '<p>Removes the flow association from a phone number claimed to your Amazon Connect instance.</p> <important> <p>If the number is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>PhoneNumberId</code> URI request parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ PhoneNumberId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ instanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone-number/list',
    describeRoute({
      operationId: 'ListPhoneNumbersV2',
      description:
        '<p>Lists phone numbers claimed to your Amazon Connect instance or traffic distribution group. If the provided <code>TargetArn</code> is a traffic distribution group, you can call this API in both Amazon Web Services Regions associated with traffic distribution group.</p> <p>For more information about phone numbers, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-center-phone-number.html">Set Up Phone Numbers for Your Contact Center</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListPhoneNumbersV2ResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          TargetArn: Type.Optional(
            Type.String({
              description:
                'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to. If <code>TargetArn</code> input is not provided, this API lists numbers claimed to all the Amazon Connect instances belonging to your account in the same Amazon Web Services Region as the request.',
            }),
          ),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 1000,
              description: 'The maximum number of results to return per page.',
            }),
          ),
          NextToken: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 100000,
              description:
                'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
            }),
          ),
          PhoneNumberCountryCodes: Type.Optional(
            Type.Array(PhoneNumberCountryCodeSchema, {
              maxItems: 10,
              description: 'The ISO country code.',
            }),
          ),
          PhoneNumberTypes: Type.Optional(
            Type.Array(PhoneNumberTypeSchema, {
              maxItems: 2,
              description: 'The type of phone number.',
            }),
          ),
          PhoneNumberPrefix: Type.Optional(
            Type.String({
              pattern: '\\\\+?[0-9]{1,11}',
              description:
                'The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone-number/search-available',
    describeRoute({
      operationId: 'SearchAvailablePhoneNumbers',
      description:
        'Searches for available phone numbers that you can claim to your Amazon Connect instance or traffic distribution group. If the provided <code>TargetArn</code> is a traffic distribution group, you can call this API in both Amazon Web Services Regions associated with the traffic distribution group.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchAvailablePhoneNumbersResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          TargetArn: Type.String({
            description:
              'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
          }),
          PhoneNumberCountryCode: Type.Union(
            [
              Type.Literal('AF'),
              Type.Literal('AL'),
              Type.Literal('DZ'),
              Type.Literal('AS'),
              Type.Literal('AD'),
              Type.Literal('AO'),
              Type.Literal('AI'),
              Type.Literal('AQ'),
              Type.Literal('AG'),
              Type.Literal('AR'),
              Type.Literal('AM'),
              Type.Literal('AW'),
              Type.Literal('AU'),
              Type.Literal('AT'),
              Type.Literal('AZ'),
              Type.Literal('BS'),
              Type.Literal('BH'),
              Type.Literal('BD'),
              Type.Literal('BB'),
              Type.Literal('BY'),
              Type.Literal('BE'),
              Type.Literal('BZ'),
              Type.Literal('BJ'),
              Type.Literal('BM'),
              Type.Literal('BT'),
              Type.Literal('BO'),
              Type.Literal('BA'),
              Type.Literal('BW'),
              Type.Literal('BR'),
              Type.Literal('IO'),
              Type.Literal('VG'),
              Type.Literal('BN'),
              Type.Literal('BG'),
              Type.Literal('BF'),
              Type.Literal('BI'),
              Type.Literal('KH'),
              Type.Literal('CM'),
              Type.Literal('CA'),
              Type.Literal('CV'),
              Type.Literal('KY'),
              Type.Literal('CF'),
              Type.Literal('TD'),
              Type.Literal('CL'),
              Type.Literal('CN'),
              Type.Literal('CX'),
              Type.Literal('CC'),
              Type.Literal('CO'),
              Type.Literal('KM'),
              Type.Literal('CK'),
              Type.Literal('CR'),
              Type.Literal('HR'),
              Type.Literal('CU'),
              Type.Literal('CW'),
              Type.Literal('CY'),
              Type.Literal('CZ'),
              Type.Literal('CD'),
              Type.Literal('DK'),
              Type.Literal('DJ'),
              Type.Literal('DM'),
              Type.Literal('DO'),
              Type.Literal('TL'),
              Type.Literal('EC'),
              Type.Literal('EG'),
              Type.Literal('SV'),
              Type.Literal('GQ'),
              Type.Literal('ER'),
              Type.Literal('EE'),
              Type.Literal('ET'),
              Type.Literal('FK'),
              Type.Literal('FO'),
              Type.Literal('FJ'),
              Type.Literal('FI'),
              Type.Literal('FR'),
              Type.Literal('PF'),
              Type.Literal('GA'),
              Type.Literal('GM'),
              Type.Literal('GE'),
              Type.Literal('DE'),
              Type.Literal('GH'),
              Type.Literal('GI'),
              Type.Literal('GR'),
              Type.Literal('GL'),
              Type.Literal('GD'),
              Type.Literal('GU'),
              Type.Literal('GT'),
              Type.Literal('GG'),
              Type.Literal('GN'),
              Type.Literal('GW'),
              Type.Literal('GY'),
              Type.Literal('HT'),
              Type.Literal('HN'),
              Type.Literal('HK'),
              Type.Literal('HU'),
              Type.Literal('IS'),
              Type.Literal('IN'),
              Type.Literal('ID'),
              Type.Literal('IR'),
              Type.Literal('IQ'),
              Type.Literal('IE'),
              Type.Literal('IM'),
              Type.Literal('IL'),
              Type.Literal('IT'),
              Type.Literal('CI'),
              Type.Literal('JM'),
              Type.Literal('JP'),
              Type.Literal('JE'),
              Type.Literal('JO'),
              Type.Literal('KZ'),
              Type.Literal('KE'),
              Type.Literal('KI'),
              Type.Literal('KW'),
              Type.Literal('KG'),
              Type.Literal('LA'),
              Type.Literal('LV'),
              Type.Literal('LB'),
              Type.Literal('LS'),
              Type.Literal('LR'),
              Type.Literal('LY'),
              Type.Literal('LI'),
              Type.Literal('LT'),
              Type.Literal('LU'),
              Type.Literal('MO'),
              Type.Literal('MK'),
              Type.Literal('MG'),
              Type.Literal('MW'),
              Type.Literal('MY'),
              Type.Literal('MV'),
              Type.Literal('ML'),
              Type.Literal('MT'),
              Type.Literal('MH'),
              Type.Literal('MR'),
              Type.Literal('MU'),
              Type.Literal('YT'),
              Type.Literal('MX'),
              Type.Literal('FM'),
              Type.Literal('MD'),
              Type.Literal('MC'),
              Type.Literal('MN'),
              Type.Literal('ME'),
              Type.Literal('MS'),
              Type.Literal('MA'),
              Type.Literal('MZ'),
              Type.Literal('MM'),
              Type.Literal('NA'),
              Type.Literal('NR'),
              Type.Literal('NP'),
              Type.Literal('NL'),
              Type.Literal('AN'),
              Type.Literal('NC'),
              Type.Literal('NZ'),
              Type.Literal('NI'),
              Type.Literal('NE'),
              Type.Literal('NG'),
              Type.Literal('NU'),
              Type.Literal('KP'),
              Type.Literal('MP'),
              Type.Literal('NO'),
              Type.Literal('OM'),
              Type.Literal('PK'),
              Type.Literal('PW'),
              Type.Literal('PA'),
              Type.Literal('PG'),
              Type.Literal('PY'),
              Type.Literal('PE'),
              Type.Literal('PH'),
              Type.Literal('PN'),
              Type.Literal('PL'),
              Type.Literal('PT'),
              Type.Literal('PR'),
              Type.Literal('QA'),
              Type.Literal('CG'),
              Type.Literal('RE'),
              Type.Literal('RO'),
              Type.Literal('RU'),
              Type.Literal('RW'),
              Type.Literal('BL'),
              Type.Literal('SH'),
              Type.Literal('KN'),
              Type.Literal('LC'),
              Type.Literal('MF'),
              Type.Literal('PM'),
              Type.Literal('VC'),
              Type.Literal('WS'),
              Type.Literal('SM'),
              Type.Literal('ST'),
              Type.Literal('SA'),
              Type.Literal('SN'),
              Type.Literal('RS'),
              Type.Literal('SC'),
              Type.Literal('SL'),
              Type.Literal('SG'),
              Type.Literal('SX'),
              Type.Literal('SK'),
              Type.Literal('SI'),
              Type.Literal('SB'),
              Type.Literal('SO'),
              Type.Literal('ZA'),
              Type.Literal('KR'),
              Type.Literal('ES'),
              Type.Literal('LK'),
              Type.Literal('SD'),
              Type.Literal('SR'),
              Type.Literal('SJ'),
              Type.Literal('SZ'),
              Type.Literal('SE'),
              Type.Literal('CH'),
              Type.Literal('SY'),
              Type.Literal('TW'),
              Type.Literal('TJ'),
              Type.Literal('TZ'),
              Type.Literal('TH'),
              Type.Literal('TG'),
              Type.Literal('TK'),
              Type.Literal('TO'),
              Type.Literal('TT'),
              Type.Literal('TN'),
              Type.Literal('TR'),
              Type.Literal('TM'),
              Type.Literal('TC'),
              Type.Literal('TV'),
              Type.Literal('VI'),
              Type.Literal('UG'),
              Type.Literal('UA'),
              Type.Literal('AE'),
              Type.Literal('GB'),
              Type.Literal('US'),
              Type.Literal('UY'),
              Type.Literal('UZ'),
              Type.Literal('VU'),
              Type.Literal('VA'),
              Type.Literal('VE'),
              Type.Literal('VN'),
              Type.Literal('WF'),
              Type.Literal('EH'),
              Type.Literal('YE'),
              Type.Literal('ZM'),
              Type.Literal('ZW'),
            ],
            { description: 'The ISO country code.' },
          ),
          PhoneNumberType: Type.Union([Type.Literal('TOLL_FREE'), Type.Literal('DID')], {
            description: 'The type of phone number.',
          }),
          PhoneNumberPrefix: Type.Optional(
            Type.String({
              pattern: '\\\\+?[0-9]{1,11}',
              description:
                'The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.',
            }),
          ),
          MaxResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 10,
              description: 'The maximum number of results to return per page.',
            }),
          ),
          NextToken: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 100000,
              description:
                'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
