import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(ListSitesOutputSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          NextToken: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(\d+)##(\S+)$/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('The pagination token.'),
          ),
          MaxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.description('The maximum page size.'),
          ),
          OperatingAddressCountryCodeFilter: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CountryCodeSchema),
          ),
          OperatingAddressStateOrRegionFilter: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StateOrRegionSchema),
          ),
          OperatingAddressCityFilter: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CitySchema),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
          content: { 'application/json': { schema: resolver(CreateSiteOutputSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S ]+$/), v.minCodePoints(1), v.maxCodePoints(1000)),
          v.description('The name of the site.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\S ]+$/), v.minCodePoints(1), v.maxCodePoints(1001)),
            v.description('The description of the site.'),
          ),
        ),
        Notes: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\S \n]+$/), v.minCodePoints(1), v.maxCodePoints(2000)),
            v.description(
              'Additional information that you provide about site access requirements, electrician scheduling, personal protective equipment, or regulation of equipment materials that could affect your installation process. ',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(' The tags to apply to a site. '),
          ),
        ),
        OperatingAddress: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ContactName: v.intersect([
                  ContactNameSchema,
                  v.pipe(v.any(), v.description('The name of the contact.')),
                ]),
                ContactPhoneNumber: v.intersect([
                  ContactPhoneNumberSchema,
                  v.pipe(v.any(), v.description('The phone number of the contact.')),
                ]),
                AddressLine1: v.intersect([
                  AddressLine1Schema,
                  v.pipe(v.any(), v.description('The first line of the address.')),
                ]),
                AddressLine2: v.intersect([
                  AddressLine2Schema,
                  v.pipe(v.any(), v.description('The second line of the address.')),
                ]),
                AddressLine3: v.intersect([
                  AddressLine3Schema,
                  v.pipe(v.any(), v.description('The third line of the address.')),
                ]),
                City: v.intersect([
                  CitySchema,
                  v.pipe(v.any(), v.description('The city for the address.')),
                ]),
                StateOrRegion: v.intersect([
                  StateOrRegionSchema,
                  v.pipe(v.any(), v.description('The state for the address.')),
                ]),
                DistrictOrCounty: v.intersect([
                  DistrictOrCountySchema,
                  v.pipe(v.any(), v.description('The district or county for the address.')),
                ]),
                PostalCode: v.intersect([
                  PostalCodeSchema,
                  v.pipe(v.any(), v.description('The postal code for the address.')),
                ]),
                CountryCode: v.intersect([
                  CountryCodeSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ISO-3166 two-letter country code for the address.'),
                  ),
                ]),
                Municipality: v.intersect([
                  MunicipalitySchema,
                  v.pipe(v.any(), v.description('The municipality for the address.')),
                ]),
              }),
            ),
            v.description(' Information about an address. '),
          ),
        ),
        ShippingAddress: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ContactName: v.intersect([
                  ContactNameSchema,
                  v.pipe(v.any(), v.description('The name of the contact.')),
                ]),
                ContactPhoneNumber: v.intersect([
                  ContactPhoneNumberSchema,
                  v.pipe(v.any(), v.description('The phone number of the contact.')),
                ]),
                AddressLine1: v.intersect([
                  AddressLine1Schema,
                  v.pipe(v.any(), v.description('The first line of the address.')),
                ]),
                AddressLine2: v.intersect([
                  AddressLine2Schema,
                  v.pipe(v.any(), v.description('The second line of the address.')),
                ]),
                AddressLine3: v.intersect([
                  AddressLine3Schema,
                  v.pipe(v.any(), v.description('The third line of the address.')),
                ]),
                City: v.intersect([
                  CitySchema,
                  v.pipe(v.any(), v.description('The city for the address.')),
                ]),
                StateOrRegion: v.intersect([
                  StateOrRegionSchema,
                  v.pipe(v.any(), v.description('The state for the address.')),
                ]),
                DistrictOrCounty: v.intersect([
                  DistrictOrCountySchema,
                  v.pipe(v.any(), v.description('The district or county for the address.')),
                ]),
                PostalCode: v.intersect([
                  PostalCodeSchema,
                  v.pipe(v.any(), v.description('The postal code for the address.')),
                ]),
                CountryCode: v.intersect([
                  CountryCodeSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ISO-3166 two-letter country code for the address.'),
                  ),
                ]),
                Municipality: v.intersect([
                  MunicipalitySchema,
                  v.pipe(v.any(), v.description('The municipality for the address.')),
                ]),
              }),
            ),
            v.description(' Information about an address. '),
          ),
        ),
        RackPhysicalProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                PowerDrawKva: v.intersect([
                  PowerDrawKvaSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The power draw available at the hardware placement position for the rack. ',
                    ),
                  ),
                ]),
                PowerPhase: v.intersect([
                  PowerPhaseSchema,
                  v.pipe(
                    v.any(),
                    v.description('The power option that you can provide for hardware.'),
                  ),
                ]),
                PowerConnector: v.intersect([
                  PowerConnectorSchema,
                  v.pipe(v.any(), v.description('The power connector for the hardware. ')),
                ]),
                PowerFeedDrop: v.intersect([
                  PowerFeedDropSchema,
                  v.pipe(v.any(), v.description('The position of the power feed.')),
                ]),
                UplinkGbps: v.intersect([
                  UplinkGbpsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The uplink speed the rack supports for the connection to the Region. ',
                    ),
                  ),
                ]),
                UplinkCount: v.intersect([
                  UplinkCountSchema,
                  v.pipe(
                    v.any(),
                    v.description('The number of uplinks each Outpost network device.'),
                  ),
                ]),
                FiberOpticCableType: v.intersect([
                  FiberOpticCableTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description('The type of fiber used to attach the Outpost to the network. '),
                  ),
                ]),
                OpticalStandard: v.intersect([
                  OpticalStandardSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of optical standard used to attach the Outpost to the network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. ',
                    ),
                  ),
                ]),
                MaximumSupportedWeightLbs: v.intersect([
                  MaximumSupportedWeightLbsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000 lbs (907 kg). ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              ' Information about the physical and logistical details for racks at sites. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. ',
            ),
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(GetSiteOutputSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        SiteId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The ID of the site.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
          content: { 'application/json': { schema: resolver(DeleteSiteOutputSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        SiteId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The ID of the site.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
          content: { 'application/json': { schema: resolver(UpdateSiteOutputSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        SiteId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The ID of the site.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.regex(/^[\S ]+$/), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description('The name of the site.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.regex(/^[\S ]+$/), v.minCodePoints(1), v.maxCodePoints(1001)),
            v.description('The description of the site.'),
          ),
          Notes: v.pipe(
            v.pipe(v.string(), v.regex(/^[\S \n]+$/), v.minCodePoints(1), v.maxCodePoints(2000)),
            v.description('Notes about a site.'),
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
          content: { 'application/json': { schema: resolver(GetSiteAddressOutputSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        SiteId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The ID of the site.'),
        ),
      }),
    ),
    validator(
      'query',
      v.object({ AddressType: v.picklist(['SHIPPING_ADDRESS', 'OPERATING_ADDRESS']) }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
          content: { 'application/json': { schema: resolver(UpdateSiteAddressOutputSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        SiteId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The ID of the site.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        AddressType: v.pipe(
          v.picklist(['SHIPPING_ADDRESS', 'OPERATING_ADDRESS']),
          v.description(' The type of the address. '),
        ),
        Address: v.pipe(
          v.partial(
            v.object({
              ContactName: v.intersect([
                ContactNameSchema,
                v.pipe(v.any(), v.description('The name of the contact.')),
              ]),
              ContactPhoneNumber: v.intersect([
                ContactPhoneNumberSchema,
                v.pipe(v.any(), v.description('The phone number of the contact.')),
              ]),
              AddressLine1: v.intersect([
                AddressLine1Schema,
                v.pipe(v.any(), v.description('The first line of the address.')),
              ]),
              AddressLine2: v.intersect([
                AddressLine2Schema,
                v.pipe(v.any(), v.description('The second line of the address.')),
              ]),
              AddressLine3: v.intersect([
                AddressLine3Schema,
                v.pipe(v.any(), v.description('The third line of the address.')),
              ]),
              City: v.intersect([
                CitySchema,
                v.pipe(v.any(), v.description('The city for the address.')),
              ]),
              StateOrRegion: v.intersect([
                StateOrRegionSchema,
                v.pipe(v.any(), v.description('The state for the address.')),
              ]),
              DistrictOrCounty: v.intersect([
                DistrictOrCountySchema,
                v.pipe(v.any(), v.description('The district or county for the address.')),
              ]),
              PostalCode: v.intersect([
                PostalCodeSchema,
                v.pipe(v.any(), v.description('The postal code for the address.')),
              ]),
              CountryCode: v.intersect([
                CountryCodeSchema,
                v.pipe(
                  v.any(),
                  v.description('The ISO-3166 two-letter country code for the address.'),
                ),
              ]),
              Municipality: v.intersect([
                MunicipalitySchema,
                v.pipe(v.any(), v.description('The municipality for the address.')),
              ]),
            }),
          ),
          v.description(' Information about an address. '),
        ),
      }),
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
            'application/json': { schema: resolver(UpdateSiteRackPhysicalPropertiesOutputSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        SiteId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The ID of the site.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          PowerDrawKva: v.pipe(
            v.picklist(['POWER_5_KVA', 'POWER_10_KVA', 'POWER_15_KVA', 'POWER_30_KVA']),
            v.description(
              'The power draw, in kVA, available at the hardware placement position for the rack.',
            ),
          ),
          PowerPhase: v.pipe(
            v.picklist(['SINGLE_PHASE', 'THREE_PHASE']),
            v.description(
              '<p>The power option that you can provide for hardware. </p> <ul> <li> <p>Single-phase AC feed: 200 V to 277 V, 50 Hz or 60 Hz</p> </li> <li> <p>Three-phase AC feed: 346 V to 480 V, 50 Hz or 60 Hz</p> </li> </ul>',
            ),
          ),
          PowerConnector: v.pipe(
            v.picklist(['L6_30P', 'IEC309', 'AH530P7W', 'AH532P6W']),
            v.description(
              '<p>The power connector that Amazon Web Services should plan to provide for connections to the hardware. Note the correlation between <code>PowerPhase</code> and <code>PowerConnector</code>. </p> <ul> <li> <p>Single-phase AC feed</p> <ul> <li> <p> <b>L6-30P</b> – (common in US); 30A; single phase</p> </li> <li> <p> <b>IEC309 (blue)</b> – P+N+E, 6hr; 32 A; single phase</p> </li> </ul> </li> <li> <p>Three-phase AC feed</p> <ul> <li> <p> <b>AH530P7W (red)</b> – 3P+N+E, 7hr; 30A; three phase</p> </li> <li> <p> <b>AH532P6W (red)</b> – 3P+N+E, 6hr; 32A; three phase</p> </li> </ul> </li> </ul>',
            ),
          ),
          PowerFeedDrop: v.pipe(
            v.picklist(['ABOVE_RACK', 'BELOW_RACK']),
            v.description('Indicates whether the power feed comes above or below the rack. '),
          ),
          UplinkGbps: v.pipe(
            v.picklist(['UPLINK_1G', 'UPLINK_10G', 'UPLINK_40G', 'UPLINK_100G']),
            v.description(
              'The uplink speed the rack should support for the connection to the Region. ',
            ),
          ),
          UplinkCount: v.pipe(
            v.picklist([
              'UPLINK_COUNT_1',
              'UPLINK_COUNT_2',
              'UPLINK_COUNT_3',
              'UPLINK_COUNT_4',
              'UPLINK_COUNT_5',
              'UPLINK_COUNT_6',
              'UPLINK_COUNT_7',
              'UPLINK_COUNT_8',
              'UPLINK_COUNT_12',
              'UPLINK_COUNT_16',
            ]),
            v.description(
              '<p>Racks come with two Outpost network devices. Depending on the supported uplink speed at the site, the Outpost network devices provide a variable number of uplinks. Specify the number of uplinks for each Outpost network device that you intend to use to connect the rack to your network. Note the correlation between <code>UplinkGbps</code> and <code>UplinkCount</code>. </p> <ul> <li> <p>1Gbps - Uplinks available: 1, 2, 4, 6, 8</p> </li> <li> <p>10Gbps - Uplinks available: 1, 2, 4, 8, 12, 16</p> </li> <li> <p>40 and 100 Gbps- Uplinks available: 1, 2, 4</p> </li> </ul>',
            ),
          ),
          FiberOpticCableType: v.pipe(
            v.picklist(['SINGLE_MODE', 'MULTI_MODE']),
            v.description(
              'The type of fiber that you will use to attach the Outpost to your network. ',
            ),
          ),
          OpticalStandard: v.pipe(
            v.picklist([
              'OPTIC_10GBASE_SR',
              'OPTIC_10GBASE_IR',
              'OPTIC_10GBASE_LR',
              'OPTIC_40GBASE_SR',
              'OPTIC_40GBASE_ESR',
              'OPTIC_40GBASE_IR4_LR4L',
              'OPTIC_40GBASE_LR4',
              'OPTIC_100GBASE_SR4',
              'OPTIC_100GBASE_CWDM4',
              'OPTIC_100GBASE_LR4',
              'OPTIC_100G_PSM4_MSA',
              'OPTIC_1000BASE_LX',
              'OPTIC_1000BASE_SX',
            ]),
            v.description(
              '<p>The type of optical standard that you will use to attach the Outpost to your network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. </p> <ul> <li> <p> <code>OPTIC_10GBASE_SR</code>: 10GBASE-SR</p> </li> <li> <p> <code>OPTIC_10GBASE_IR</code>: 10GBASE-IR</p> </li> <li> <p> <code>OPTIC_10GBASE_LR</code>: 10GBASE-LR</p> </li> <li> <p> <code>OPTIC_40GBASE_SR</code>: 40GBASE-SR</p> </li> <li> <p> <code>OPTIC_40GBASE_ESR</code>: 40GBASE-ESR</p> </li> <li> <p> <code>OPTIC_40GBASE_IR4_LR4L</code>: 40GBASE-IR (LR4L)</p> </li> <li> <p> <code>OPTIC_40GBASE_LR4</code>: 40GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100GBASE_SR4</code>: 100GBASE-SR4</p> </li> <li> <p> <code>OPTIC_100GBASE_CWDM4</code>: 100GBASE-CWDM4</p> </li> <li> <p> <code>OPTIC_100GBASE_LR4</code>: 100GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100G_PSM4_MSA</code>: 100G PSM4 MSA</p> </li> <li> <p> <code>OPTIC_1000BASE_LX</code>: 1000Base-LX</p> </li> <li> <p> <code>OPTIC_1000BASE_SX</code> : 1000Base-SX</p> </li> </ul>',
            ),
          ),
          MaximumSupportedWeightLbs: v.pipe(
            v.picklist([
              'NO_LIMIT',
              'MAX_1400_LBS',
              'MAX_1600_LBS',
              'MAX_1800_LBS',
              'MAX_2000_LBS',
            ]),
            v.description(
              'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000lbs. ',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
