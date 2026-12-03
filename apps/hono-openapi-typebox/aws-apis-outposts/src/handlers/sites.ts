import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  AccessDeniedExceptionSchema,
  NotFoundExceptionSchema,
  InternalServerExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagValueSchema,
  CreateSiteOutputSchema,
  ContactNameSchema,
  ContactPhoneNumberSchema,
  AddressLine1Schema,
  AddressLine2Schema,
  AddressLine3Schema,
  CitySchema,
  StateOrRegionSchema,
  DistrictOrCountySchema,
  PostalCodeSchema,
  CountryCodeSchema,
  MunicipalitySchema,
  PowerDrawKvaSchema,
  PowerPhaseSchema,
  PowerConnectorSchema,
  PowerFeedDropSchema,
  UplinkGbpsSchema,
  UplinkCountSchema,
  FiberOpticCableTypeSchema,
  OpticalStandardSchema,
  MaximumSupportedWeightLbsSchema,
  DeleteSiteOutputSchema,
  GetSiteOutputSchema,
  GetSiteAddressOutputSchema,
  ListSitesOutputSchema,
  UpdateSiteOutputSchema,
  UpdateSiteAddressOutputSchema,
  UpdateSiteRackPhysicalPropertiesOutputSchema,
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

export const sitesHandler = new Hono()
  .get(
    '/sites',
    describeRoute({
      operationId: 'ListSites',
      description:
        '<p>Lists the Outpost sites for your Amazon Web Services account. Use filters to return specific results.</p> <p>Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListSitesOutputSchema)) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          NextToken: Type.Optional(
            Type.String({
              pattern: '^(\\d+)##(\\S+)$',
              minLength: 1,
              maxLength: 2048,
              description: 'The pagination token.',
            }),
          ),
          MaxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          OperatingAddressCountryCodeFilter: Type.Optional(Type.Array(CountryCodeSchema)),
          OperatingAddressStateOrRegionFilter: Type.Optional(Type.Array(StateOrRegionSchema)),
          OperatingAddressCityFilter: Type.Optional(Type.Array(CitySchema)),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites',
    describeRoute({
      operationId: 'CreateSite',
      description: ' Creates a site for an Outpost. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateSiteOutputSchema)) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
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
          Name: Type.String({
            pattern: '^[\\S ]+$',
            minLength: 1,
            maxLength: 1000,
            description: 'The name of the site.',
          }),
          Description: Type.Optional(
            Type.String({
              pattern: '^[\\S ]+$',
              minLength: 1,
              maxLength: 1001,
              description: 'The description of the site.',
            }),
          ),
          Notes: Type.Optional(
            Type.String({
              pattern: '^[\\S \\n]+$',
              minLength: 1,
              maxLength: 2000,
              description:
                'Additional information that you provide about site access requirements, electrician scheduling, personal protective equipment, or regulation of equipment materials that could affect your installation process. ',
            }),
          ),
          Tags: Type.Optional(
            Type.Record(Type.String(), TagValueSchema, {
              minProperties: 1,
              maxProperties: 50,
              description: ' The tags to apply to a site. ',
            }),
          ),
          OperatingAddress: Type.Optional(
            Type.Object(
              {
                ContactName: Type.Optional(
                  Type.Intersect([
                    ContactNameSchema,
                    Type.Any({ description: 'The name of the contact.' }),
                  ]),
                ),
                ContactPhoneNumber: Type.Optional(
                  Type.Intersect([
                    ContactPhoneNumberSchema,
                    Type.Any({ description: 'The phone number of the contact.' }),
                  ]),
                ),
                AddressLine1: Type.Optional(
                  Type.Intersect([
                    AddressLine1Schema,
                    Type.Any({ description: 'The first line of the address.' }),
                  ]),
                ),
                AddressLine2: Type.Optional(
                  Type.Intersect([
                    AddressLine2Schema,
                    Type.Any({ description: 'The second line of the address.' }),
                  ]),
                ),
                AddressLine3: Type.Optional(
                  Type.Intersect([
                    AddressLine3Schema,
                    Type.Any({ description: 'The third line of the address.' }),
                  ]),
                ),
                City: Type.Optional(
                  Type.Intersect([
                    CitySchema,
                    Type.Any({ description: 'The city for the address.' }),
                  ]),
                ),
                StateOrRegion: Type.Optional(
                  Type.Intersect([
                    StateOrRegionSchema,
                    Type.Any({ description: 'The state for the address.' }),
                  ]),
                ),
                DistrictOrCounty: Type.Optional(
                  Type.Intersect([
                    DistrictOrCountySchema,
                    Type.Any({ description: 'The district or county for the address.' }),
                  ]),
                ),
                PostalCode: Type.Optional(
                  Type.Intersect([
                    PostalCodeSchema,
                    Type.Any({ description: 'The postal code for the address.' }),
                  ]),
                ),
                CountryCode: Type.Optional(
                  Type.Intersect([
                    CountryCodeSchema,
                    Type.Any({
                      description: 'The ISO-3166 two-letter country code for the address.',
                    }),
                  ]),
                ),
                Municipality: Type.Optional(
                  Type.Intersect([
                    MunicipalitySchema,
                    Type.Any({ description: 'The municipality for the address.' }),
                  ]),
                ),
              },
              { description: ' Information about an address. ' },
            ),
          ),
          ShippingAddress: Type.Optional(
            Type.Object(
              {
                ContactName: Type.Optional(
                  Type.Intersect([
                    ContactNameSchema,
                    Type.Any({ description: 'The name of the contact.' }),
                  ]),
                ),
                ContactPhoneNumber: Type.Optional(
                  Type.Intersect([
                    ContactPhoneNumberSchema,
                    Type.Any({ description: 'The phone number of the contact.' }),
                  ]),
                ),
                AddressLine1: Type.Optional(
                  Type.Intersect([
                    AddressLine1Schema,
                    Type.Any({ description: 'The first line of the address.' }),
                  ]),
                ),
                AddressLine2: Type.Optional(
                  Type.Intersect([
                    AddressLine2Schema,
                    Type.Any({ description: 'The second line of the address.' }),
                  ]),
                ),
                AddressLine3: Type.Optional(
                  Type.Intersect([
                    AddressLine3Schema,
                    Type.Any({ description: 'The third line of the address.' }),
                  ]),
                ),
                City: Type.Optional(
                  Type.Intersect([
                    CitySchema,
                    Type.Any({ description: 'The city for the address.' }),
                  ]),
                ),
                StateOrRegion: Type.Optional(
                  Type.Intersect([
                    StateOrRegionSchema,
                    Type.Any({ description: 'The state for the address.' }),
                  ]),
                ),
                DistrictOrCounty: Type.Optional(
                  Type.Intersect([
                    DistrictOrCountySchema,
                    Type.Any({ description: 'The district or county for the address.' }),
                  ]),
                ),
                PostalCode: Type.Optional(
                  Type.Intersect([
                    PostalCodeSchema,
                    Type.Any({ description: 'The postal code for the address.' }),
                  ]),
                ),
                CountryCode: Type.Optional(
                  Type.Intersect([
                    CountryCodeSchema,
                    Type.Any({
                      description: 'The ISO-3166 two-letter country code for the address.',
                    }),
                  ]),
                ),
                Municipality: Type.Optional(
                  Type.Intersect([
                    MunicipalitySchema,
                    Type.Any({ description: 'The municipality for the address.' }),
                  ]),
                ),
              },
              { description: ' Information about an address. ' },
            ),
          ),
          RackPhysicalProperties: Type.Optional(
            Type.Object(
              {
                PowerDrawKva: Type.Optional(
                  Type.Intersect([
                    PowerDrawKvaSchema,
                    Type.Any({
                      description:
                        'The power draw available at the hardware placement position for the rack. ',
                    }),
                  ]),
                ),
                PowerPhase: Type.Optional(
                  Type.Intersect([
                    PowerPhaseSchema,
                    Type.Any({
                      description: 'The power option that you can provide for hardware.',
                    }),
                  ]),
                ),
                PowerConnector: Type.Optional(
                  Type.Intersect([
                    PowerConnectorSchema,
                    Type.Any({ description: 'The power connector for the hardware. ' }),
                  ]),
                ),
                PowerFeedDrop: Type.Optional(
                  Type.Intersect([
                    PowerFeedDropSchema,
                    Type.Any({ description: 'The position of the power feed.' }),
                  ]),
                ),
                UplinkGbps: Type.Optional(
                  Type.Intersect([
                    UplinkGbpsSchema,
                    Type.Any({
                      description:
                        'The uplink speed the rack supports for the connection to the Region. ',
                    }),
                  ]),
                ),
                UplinkCount: Type.Optional(
                  Type.Intersect([
                    UplinkCountSchema,
                    Type.Any({ description: 'The number of uplinks each Outpost network device.' }),
                  ]),
                ),
                FiberOpticCableType: Type.Optional(
                  Type.Intersect([
                    FiberOpticCableTypeSchema,
                    Type.Any({
                      description: 'The type of fiber used to attach the Outpost to the network. ',
                    }),
                  ]),
                ),
                OpticalStandard: Type.Optional(
                  Type.Intersect([
                    OpticalStandardSchema,
                    Type.Any({
                      description:
                        'The type of optical standard used to attach the Outpost to the network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. ',
                    }),
                  ]),
                ),
                MaximumSupportedWeightLbs: Type.Optional(
                  Type.Intersect([
                    MaximumSupportedWeightLbsSchema,
                    Type.Any({
                      description:
                        'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000 lbs (907 kg). ',
                    }),
                  ]),
                ),
              },
              {
                description:
                  ' Information about the physical and logistical details for racks at sites. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. ',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:SiteId',
    describeRoute({
      operationId: 'GetSite',
      description: 'Gets information about the specified Outpost site.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetSiteOutputSchema)) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          SiteId: Type.String({
            pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
            minLength: 1,
            maxLength: 255,
            description: 'The ID of the site.',
          }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:SiteId',
    describeRoute({
      operationId: 'DeleteSite',
      description: 'Deletes the specified site.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteSiteOutputSchema)) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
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
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          SiteId: Type.String({
            pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
            minLength: 1,
            maxLength: 255,
            description: 'The ID of the site.',
          }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:SiteId',
    describeRoute({
      operationId: 'UpdateSite',
      description: 'Updates the specified site.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateSiteOutputSchema)) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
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
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          SiteId: Type.String({
            pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
            minLength: 1,
            maxLength: 255,
            description: 'The ID of the site.',
          }),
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
          Name: Type.Optional(
            Type.String({
              pattern: '^[\\S ]+$',
              minLength: 1,
              maxLength: 1000,
              description: 'The name of the site.',
            }),
          ),
          Description: Type.Optional(
            Type.String({
              pattern: '^[\\S ]+$',
              minLength: 1,
              maxLength: 1001,
              description: 'The description of the site.',
            }),
          ),
          Notes: Type.Optional(
            Type.String({
              pattern: '^[\\S \\n]+$',
              minLength: 1,
              maxLength: 2000,
              description: 'Notes about a site.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:SiteId/address#AddressType',
    describeRoute({
      operationId: 'GetSiteAddress',
      description: ' Gets the site address of the specified site. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetSiteAddressOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          SiteId: Type.String({
            pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
            minLength: 1,
            maxLength: 255,
            description: 'The ID of the site.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          AddressType: Type.Union([
            Type.Literal('SHIPPING_ADDRESS'),
            Type.Literal('OPERATING_ADDRESS'),
          ]),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:SiteId/address',
    describeRoute({
      operationId: 'UpdateSiteAddress',
      description:
        "<p>Updates the address of the specified site.</p> <p>You can't update a site address if there is an order in progress. You must wait for the order to complete or cancel the order.</p> <p>You can update the operating address before you place an order at the site, or after all Outposts that belong to the site have been deactivated.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateSiteAddressOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          SiteId: Type.String({
            pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
            minLength: 1,
            maxLength: 255,
            description: 'The ID of the site.',
          }),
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
          AddressType: Type.Union(
            [Type.Literal('SHIPPING_ADDRESS'), Type.Literal('OPERATING_ADDRESS')],
            { description: ' The type of the address. ' },
          ),
          Address: Type.Object(
            {
              ContactName: Type.Optional(
                Type.Intersect([
                  ContactNameSchema,
                  Type.Any({ description: 'The name of the contact.' }),
                ]),
              ),
              ContactPhoneNumber: Type.Optional(
                Type.Intersect([
                  ContactPhoneNumberSchema,
                  Type.Any({ description: 'The phone number of the contact.' }),
                ]),
              ),
              AddressLine1: Type.Optional(
                Type.Intersect([
                  AddressLine1Schema,
                  Type.Any({ description: 'The first line of the address.' }),
                ]),
              ),
              AddressLine2: Type.Optional(
                Type.Intersect([
                  AddressLine2Schema,
                  Type.Any({ description: 'The second line of the address.' }),
                ]),
              ),
              AddressLine3: Type.Optional(
                Type.Intersect([
                  AddressLine3Schema,
                  Type.Any({ description: 'The third line of the address.' }),
                ]),
              ),
              City: Type.Optional(
                Type.Intersect([
                  CitySchema,
                  Type.Any({ description: 'The city for the address.' }),
                ]),
              ),
              StateOrRegion: Type.Optional(
                Type.Intersect([
                  StateOrRegionSchema,
                  Type.Any({ description: 'The state for the address.' }),
                ]),
              ),
              DistrictOrCounty: Type.Optional(
                Type.Intersect([
                  DistrictOrCountySchema,
                  Type.Any({ description: 'The district or county for the address.' }),
                ]),
              ),
              PostalCode: Type.Optional(
                Type.Intersect([
                  PostalCodeSchema,
                  Type.Any({ description: 'The postal code for the address.' }),
                ]),
              ),
              CountryCode: Type.Optional(
                Type.Intersect([
                  CountryCodeSchema,
                  Type.Any({
                    description: 'The ISO-3166 two-letter country code for the address.',
                  }),
                ]),
              ),
              Municipality: Type.Optional(
                Type.Intersect([
                  MunicipalitySchema,
                  Type.Any({ description: 'The municipality for the address.' }),
                ]),
              ),
            },
            { description: ' Information about an address. ' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:SiteId/rackPhysicalProperties',
    describeRoute({
      operationId: 'UpdateSiteRackPhysicalProperties',
      description:
        '<p>Update the physical and logistical details for a rack at a site. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. </p> <p>To update a rack at a site with an order of <code>IN_PROGRESS</code>, you must wait for the order to complete or cancel the order.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateSiteRackPhysicalPropertiesOutputSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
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
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          SiteId: Type.String({
            pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
            minLength: 1,
            maxLength: 255,
            description: 'The ID of the site.',
          }),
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
          PowerDrawKva: Type.Optional(
            Type.Union(
              [
                Type.Literal('POWER_5_KVA'),
                Type.Literal('POWER_10_KVA'),
                Type.Literal('POWER_15_KVA'),
                Type.Literal('POWER_30_KVA'),
              ],
              {
                description:
                  'The power draw, in kVA, available at the hardware placement position for the rack.',
              },
            ),
          ),
          PowerPhase: Type.Optional(
            Type.Union([Type.Literal('SINGLE_PHASE'), Type.Literal('THREE_PHASE')], {
              description:
                '<p>The power option that you can provide for hardware. </p> <ul> <li> <p>Single-phase AC feed: 200 V to 277 V, 50 Hz or 60 Hz</p> </li> <li> <p>Three-phase AC feed: 346 V to 480 V, 50 Hz or 60 Hz</p> </li> </ul>',
            }),
          ),
          PowerConnector: Type.Optional(
            Type.Union(
              [
                Type.Literal('L6_30P'),
                Type.Literal('IEC309'),
                Type.Literal('AH530P7W'),
                Type.Literal('AH532P6W'),
              ],
              {
                description:
                  '<p>The power connector that Amazon Web Services should plan to provide for connections to the hardware. Note the correlation between <code>PowerPhase</code> and <code>PowerConnector</code>. </p> <ul> <li> <p>Single-phase AC feed</p> <ul> <li> <p> <b>L6-30P</b> – (common in US); 30A; single phase</p> </li> <li> <p> <b>IEC309 (blue)</b> – P+N+E, 6hr; 32 A; single phase</p> </li> </ul> </li> <li> <p>Three-phase AC feed</p> <ul> <li> <p> <b>AH530P7W (red)</b> – 3P+N+E, 7hr; 30A; three phase</p> </li> <li> <p> <b>AH532P6W (red)</b> – 3P+N+E, 6hr; 32A; three phase</p> </li> </ul> </li> </ul>',
              },
            ),
          ),
          PowerFeedDrop: Type.Optional(
            Type.Union([Type.Literal('ABOVE_RACK'), Type.Literal('BELOW_RACK')], {
              description: 'Indicates whether the power feed comes above or below the rack. ',
            }),
          ),
          UplinkGbps: Type.Optional(
            Type.Union(
              [
                Type.Literal('UPLINK_1G'),
                Type.Literal('UPLINK_10G'),
                Type.Literal('UPLINK_40G'),
                Type.Literal('UPLINK_100G'),
              ],
              {
                description:
                  'The uplink speed the rack should support for the connection to the Region. ',
              },
            ),
          ),
          UplinkCount: Type.Optional(
            Type.Union(
              [
                Type.Literal('UPLINK_COUNT_1'),
                Type.Literal('UPLINK_COUNT_2'),
                Type.Literal('UPLINK_COUNT_3'),
                Type.Literal('UPLINK_COUNT_4'),
                Type.Literal('UPLINK_COUNT_5'),
                Type.Literal('UPLINK_COUNT_6'),
                Type.Literal('UPLINK_COUNT_7'),
                Type.Literal('UPLINK_COUNT_8'),
                Type.Literal('UPLINK_COUNT_12'),
                Type.Literal('UPLINK_COUNT_16'),
              ],
              {
                description:
                  '<p>Racks come with two Outpost network devices. Depending on the supported uplink speed at the site, the Outpost network devices provide a variable number of uplinks. Specify the number of uplinks for each Outpost network device that you intend to use to connect the rack to your network. Note the correlation between <code>UplinkGbps</code> and <code>UplinkCount</code>. </p> <ul> <li> <p>1Gbps - Uplinks available: 1, 2, 4, 6, 8</p> </li> <li> <p>10Gbps - Uplinks available: 1, 2, 4, 8, 12, 16</p> </li> <li> <p>40 and 100 Gbps- Uplinks available: 1, 2, 4</p> </li> </ul>',
              },
            ),
          ),
          FiberOpticCableType: Type.Optional(
            Type.Union([Type.Literal('SINGLE_MODE'), Type.Literal('MULTI_MODE')], {
              description:
                'The type of fiber that you will use to attach the Outpost to your network. ',
            }),
          ),
          OpticalStandard: Type.Optional(
            Type.Union(
              [
                Type.Literal('OPTIC_10GBASE_SR'),
                Type.Literal('OPTIC_10GBASE_IR'),
                Type.Literal('OPTIC_10GBASE_LR'),
                Type.Literal('OPTIC_40GBASE_SR'),
                Type.Literal('OPTIC_40GBASE_ESR'),
                Type.Literal('OPTIC_40GBASE_IR4_LR4L'),
                Type.Literal('OPTIC_40GBASE_LR4'),
                Type.Literal('OPTIC_100GBASE_SR4'),
                Type.Literal('OPTIC_100GBASE_CWDM4'),
                Type.Literal('OPTIC_100GBASE_LR4'),
                Type.Literal('OPTIC_100G_PSM4_MSA'),
                Type.Literal('OPTIC_1000BASE_LX'),
                Type.Literal('OPTIC_1000BASE_SX'),
              ],
              {
                description:
                  '<p>The type of optical standard that you will use to attach the Outpost to your network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. </p> <ul> <li> <p> <code>OPTIC_10GBASE_SR</code>: 10GBASE-SR</p> </li> <li> <p> <code>OPTIC_10GBASE_IR</code>: 10GBASE-IR</p> </li> <li> <p> <code>OPTIC_10GBASE_LR</code>: 10GBASE-LR</p> </li> <li> <p> <code>OPTIC_40GBASE_SR</code>: 40GBASE-SR</p> </li> <li> <p> <code>OPTIC_40GBASE_ESR</code>: 40GBASE-ESR</p> </li> <li> <p> <code>OPTIC_40GBASE_IR4_LR4L</code>: 40GBASE-IR (LR4L)</p> </li> <li> <p> <code>OPTIC_40GBASE_LR4</code>: 40GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100GBASE_SR4</code>: 100GBASE-SR4</p> </li> <li> <p> <code>OPTIC_100GBASE_CWDM4</code>: 100GBASE-CWDM4</p> </li> <li> <p> <code>OPTIC_100GBASE_LR4</code>: 100GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100G_PSM4_MSA</code>: 100G PSM4 MSA</p> </li> <li> <p> <code>OPTIC_1000BASE_LX</code>: 1000Base-LX</p> </li> <li> <p> <code>OPTIC_1000BASE_SX</code> : 1000Base-SX</p> </li> </ul>',
              },
            ),
          ),
          MaximumSupportedWeightLbs: Type.Optional(
            Type.Union(
              [
                Type.Literal('NO_LIMIT'),
                Type.Literal('MAX_1400_LBS'),
                Type.Literal('MAX_1600_LBS'),
                Type.Literal('MAX_1800_LBS'),
                Type.Literal('MAX_2000_LBS'),
              ],
              {
                description:
                  'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000lbs. ',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
