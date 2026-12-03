import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const atmsHandler = new Hono()
  .get(
    '/atms',
    describeRoute({
      description: 'Gets a list of all `ATM` objects.',
      responses: {
        '200': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(
                        Type.Object(
                          {
                            ATMID: Type.String({
                              minLength: 1,
                              maxLength: 35,
                              description:
                                'ATM terminal device identification for the acquirer and the issuer',
                            }),
                            ATMServices: Type.Array(
                              Type.Union(
                                [
                                  Type.Literal('Balance'),
                                  Type.Literal('BillPayments'),
                                  Type.Literal('CashDeposits'),
                                  Type.Literal('CashWithdrawal'),
                                  Type.Literal('CharityDonation'),
                                  Type.Literal('ChequeBookRequest'),
                                  Type.Literal('ChequeDeposits'),
                                  Type.Literal('FastCash'),
                                  Type.Literal('MiniStatement'),
                                  Type.Literal('MobileBankingRegistration'),
                                  Type.Literal('MobilePaymentRegistration'),
                                  Type.Literal('MobilePhoneTopUp'),
                                  Type.Literal('OrderStatement'),
                                  Type.Literal('PINActivation'),
                                  Type.Literal('PINChange'),
                                ],
                                { description: 'Information about ATM services' },
                              ),
                              {
                                minItems: 1,
                                uniqueItems: true,
                                description: 'Information about ATM services',
                              },
                            ),
                            AccessibilityTypes: Type.Optional(
                              Type.Array(
                                Type.Union(
                                  [
                                    Type.Literal('AudioCashMachine'),
                                    Type.Literal('AutomaticDoors'),
                                    Type.Literal('ChairAccess'),
                                    Type.Literal('DriveThru'),
                                    Type.Literal('ExternalRamp'),
                                    Type.Literal('InductionLoop'),
                                    Type.Literal('InternalRamp'),
                                    Type.Literal('LevelAccess'),
                                    Type.Literal('LowerLevelCounter'),
                                    Type.Literal('WheelchairAccess'),
                                  ],
                                  { description: 'Information about the accessibility' },
                                ),
                                {
                                  uniqueItems: true,
                                  description: 'Information about the accessibility',
                                },
                              ),
                            ),
                            AdditionalATMServices: Type.Optional(
                              Type.Array(
                                Type.String({
                                  minLength: 1,
                                  maxLength: 350,
                                  description: 'maxLength 350 text',
                                }),
                                { description: 'ATM Service Description' },
                              ),
                            ),
                            Address: Type.Object(
                              {
                                BuildingNumberOrName: Type.Optional(
                                  Type.String({
                                    minLength: 1,
                                    maxLength: 350,
                                    description:
                                      'Number or Name that identifies the position of a building on a street',
                                  }),
                                ),
                                Country: Type.String({
                                  pattern: '[A-Z]{2}',
                                  description: 'Nation with its own government',
                                }),
                                CountrySubDivision: Type.Optional(
                                  Type.String({
                                    minLength: 1,
                                    maxLength: 35,
                                    description:
                                      'Identifies a subdivision of a country such as state, region, county',
                                  }),
                                ),
                                OptionalAddressField: Type.Optional(
                                  Type.String({
                                    minLength: 1,
                                    maxLength: 350,
                                    description: 'Directions for customers',
                                  }),
                                ),
                                PostCode: Type.String({
                                  minLength: 1,
                                  maxLength: 16,
                                  description:
                                    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail',
                                }),
                                StreetName: Type.String({
                                  minLength: 1,
                                  maxLength: 70,
                                  description: 'Name of a street or thoroughfare',
                                }),
                                TownName: Type.Optional(
                                  Type.String({
                                    minLength: 1,
                                    maxLength: 35,
                                    description:
                                      'Name of a built-up area, with defined boundaries, and a local government',
                                  }),
                                ),
                              },
                              { additionalProperties: false, description: 'Postal Address' },
                            ),
                            BranchIdentification: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 35,
                                description:
                                  'Unique and unambiguous identification of a retail branch of a financial institution',
                              }),
                            ),
                            Currency: Type.Array(
                              Type.String({
                                pattern: '[A-Z]{3}',
                                description: 'Active or Historic Currency Code',
                              }),
                              {
                                minItems: 1,
                                uniqueItems: true,
                                description: 'Defines currency type available for dispense',
                              },
                            ),
                            GeographicLocation: Type.Object(
                              {
                                Latitude: Type.String({
                                  pattern: '^-?\\d{1,3}\\.\\d{1,8}$',
                                  description:
                                    'The Latitude measured in decimal format according to ISO 213',
                                }),
                                Longitude: Type.String({
                                  pattern: '^-?\\d{1,3}\\.\\d{1,8}$',
                                  description:
                                    'The longitude measured in decimal format according to ISO 213',
                                }),
                              },
                              {
                                additionalProperties: false,
                                description: 'Geographic Coordinates',
                              },
                            ),
                            LocationCategory: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('Airport'),
                                  Type.Literal('BankSpecialisedOutlet'),
                                  Type.Literal('BranchExternal'),
                                  Type.Literal('BranchInternal'),
                                  Type.Literal('BranchLobby'),
                                  Type.Literal('BureauDeChange'),
                                  Type.Literal('CoachStation'),
                                  Type.Literal('CommercialSpaceInternal'),
                                  Type.Literal('ConvenienceStore'),
                                  Type.Literal('ExhibitionCentre'),
                                  Type.Literal('FactoryOrOffice'),
                                  Type.Literal('FillingStation'),
                                  Type.Literal('FinancialInstitution'),
                                  Type.Literal('GovernmentOffice'),
                                  Type.Literal('Hospital'),
                                  Type.Literal('Hotel'),
                                  Type.Literal('KioskPod'),
                                  Type.Literal('LeisureCentre'),
                                  Type.Literal('PleasurePark'),
                                  Type.Literal('PublicHouse'),
                                  Type.Literal('RailwayStation'),
                                  Type.Literal('RemoteUnit'),
                                  Type.Literal('RetailerDepartmentStore'),
                                  Type.Literal('RetailerOutlet'),
                                  Type.Literal('SeaportTerminal'),
                                  Type.Literal('ServiceStation'),
                                  Type.Literal('ShoppingCentreExternal'),
                                  Type.Literal('ShoppingCentreInternal'),
                                  Type.Literal('StorageDepot'),
                                  Type.Literal('SupermarketExternal'),
                                  Type.Literal('SupermarketInternal'),
                                  Type.Literal('UndergroundRailwayStation'),
                                  Type.Literal('UniversityOrCollege'),
                                ],
                                { description: 'Indicates the environment of the ATM' },
                              ),
                            ),
                            MinimumValueDispensed: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('£5'),
                                  Type.Literal('£10'),
                                  Type.Literal('£20'),
                                  Type.Literal('£50'),
                                  Type.Literal('£100'),
                                ],
                                { description: 'Minimum currency denominations usually available' },
                              ),
                            ),
                            Organisation: Type.Object(
                              {
                                Brand: Type.Object(
                                  {
                                    TrademarkID: Type.String({
                                      minLength: 1,
                                      maxLength: 35,
                                      description:
                                        'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                                    }),
                                    TrademarkIPOCode: Type.Union(
                                      [Type.Literal('UK'), Type.Literal('EU')],
                                      {
                                        description:
                                          'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                                      },
                                    ),
                                  },
                                  { additionalProperties: false, description: 'Brand' },
                                ),
                                ParentOrganisation: Type.Object(
                                  {
                                    BIC: Type.Optional(
                                      Type.String({
                                        pattern: '[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?',
                                        description: 'The BIC from the organisation',
                                      }),
                                    ),
                                    LEI: Type.Optional(
                                      Type.String({
                                        pattern: '^[A-Z0-9]{18,18}[0-9]{2,2}$',
                                        description: 'The LEI ID of the organisation',
                                      }),
                                    ),
                                    OrganisationName: Type.Object(
                                      {
                                        LegalName: Type.String({
                                          minLength: 1,
                                          maxLength: 35,
                                          description: 'Legal Name of the organisation',
                                        }),
                                      },
                                      {
                                        additionalProperties: false,
                                        description: 'Organisation Name',
                                      },
                                    ),
                                  },
                                  {
                                    additionalProperties: false,
                                    description: 'Parent organisation',
                                  },
                                ),
                              },
                              { additionalProperties: false, description: 'Organisation' },
                            ),
                            SiteID: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 35,
                                description: 'Site identifying code, where ATM is located',
                              }),
                            ),
                            SiteName: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 35,
                                description: 'Site identifying name, where ATM is located',
                              }),
                            ),
                            SupportedLanguages: Type.Array(
                              Type.String({ description: 'must be ISO 693-2 codes' }),
                              { minItems: 1, description: 'Languages that the ATM supports' },
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      meta: Type.Object(
                        {
                          Agreement: Type.Literal(
                            'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions',
                          ),
                          LastUpdated: Type.String({ format: 'date-time' }),
                          License: Type.Literal('https://www.openbanking.org.uk/open-licence', {
                            description: 'Open Banking License',
                          }),
                          TermsOfUse: Type.Literal('https://www.openbanking.org.uk/terms', {
                            description: 'Open Banking Terms of Use',
                          }),
                          TotalResults: Type.Integer(),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'Successful response with a list of `ATM` data',
          headers: {
            'Cache-Control': {
              description: 'Describes how long this response can be cached',
              schema: { default: 'max-age=28800', type: 'string' },
            },
            Etag: {
              description: 'A unique ID identifying whether this resource has changed',
              schema: { type: 'string' },
            },
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { default: 'max-age=31536000', type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      description: Type.Literal(
                        'You have sent a request which could not be understood.',
                      ),
                      status: Type.Literal('400'),
                      title: Type.Literal('Bad request'),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'You have sent a request which could not be understood.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        '408': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      description: Type.Literal(
                        'Your client has failed to submit a request, and a timeout has occurred.',
                      ),
                      status: Type.Literal('408'),
                      title: Type.Literal('Client timeout'),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'Your client has failed to submit a request, and a timeout has occurred.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        '429': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      description: Type.Literal(
                        'You have requested this resource too often. Slow down.',
                      ),
                      status: Type.Literal('429'),
                      title: Type.Literal('Too many requests'),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'You have requested this resource too often. Slow down.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        '500': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      description: Type.Literal(
                        'An error occurred on the server. No further information is available.',
                      ),
                      status: Type.Literal('500'),
                      title: Type.Literal('Internal server error'),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'An error occurred on the server. No further information is available.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        '503': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      description: Type.Literal('The service is temporarily unavailable.'),
                      status: Type.Literal('503'),
                      title: Type.Literal('Service temporarily unavailable'),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'The service is temporarily unavailable.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        default: {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      description: Type.String({
                        description: 'Further details describing the error',
                      }),
                      status: Type.String({
                        description: 'This corresponds to the HTTP status code',
                      }),
                      title: Type.String({ description: 'A short title of the type of error' }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'A standard error response.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
      },
      tags: ['ATM'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'if-modified-since': Type.Optional(Type.String()),
          'if-none-match': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/atms',
    describeRoute({
      description: 'Gets header information on the current set of `ATM` data',
      responses: {
        default: {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'No response',
        },
      },
      tags: ['ATM'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'if-modified-since': Type.Optional(Type.String()),
          'if-none-match': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
