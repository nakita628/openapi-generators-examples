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

export const branchesHandler = new Hono()
  .get(
    '/branches',
    describeRoute({
      description: 'Gets a list of all `Branch` objects.',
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
                            ATMAtBranch: Type.Boolean({
                              description: 'Indicated whether an ATM is at the branch',
                            }),
                            AccessibilityTypes: Type.Optional(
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
                                PostCode: Type.Optional(
                                  Type.String({
                                    minLength: 1,
                                    maxLength: 16,
                                    description:
                                      'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail',
                                  }),
                                ),
                                StreetName: Type.Optional(
                                  Type.String({
                                    minLength: 1,
                                    maxLength: 70,
                                    description: 'Name of a street or thoroughfare',
                                  }),
                                ),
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
                            AlternatePhone: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    AlternateTelephoneNumber: Type.Optional(
                                      Type.String({
                                        pattern: '^[+][0-9]{1,3}-[0-9()+-]{1,30}$',
                                        description:
                                          'Collection of information that identifies a phone number, as defined by telecom services.',
                                      }),
                                    ),
                                    AlternateTelephoneNumberDescription: Type.Optional(
                                      Type.String({
                                        minLength: 1,
                                        maxLength: 35,
                                        description: 'Description of the telephone number',
                                      }),
                                    ),
                                  },
                                  {
                                    additionalProperties: false,
                                    description: 'Alternative Phone Number',
                                  },
                                ),
                              ),
                            ),
                            ArrivalTime: Type.Optional(
                              Type.String({
                                pattern:
                                  '^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\\d{3})|(^24:00:00\\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$',
                                description: 'Time that the mobile branch is scheduled to arrive',
                              }),
                            ),
                            BranchDescription: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 140,
                                description: 'Description of the branch',
                              }),
                            ),
                            BranchFacilitiesName: Type.Optional(
                              Type.Array(
                                Type.Union(
                                  [
                                    Type.Literal('BusinessITSupport'),
                                    Type.Literal('CollectionLockers'),
                                    Type.Literal('MeetingRooms'),
                                    Type.Literal('Parking'),
                                    Type.Literal('Wifi'),
                                  ],
                                  { description: 'Information about branch facilities' },
                                ),
                                {
                                  uniqueItems: true,
                                  description: 'Information about branch facilities',
                                },
                              ),
                            ),
                            BranchIdentification: Type.String({
                              minLength: 1,
                              maxLength: 35,
                              description:
                                'Unique and unambiguous identification of a retail branch of a financial institution',
                            }),
                            BranchMediatedServiceName: Type.Optional(
                              Type.Array(
                                Type.Union(
                                  [
                                    Type.Literal('BureauDeChange'),
                                    Type.Literal('BusinessCounter'),
                                    Type.Literal('CardIssuanceFacility'),
                                    Type.Literal('CounterServices'),
                                    Type.Literal('DriveThru'),
                                    Type.Literal('MortgageAdvisor'),
                                    Type.Literal('NightSafe'),
                                    Type.Literal('OnDemandCurrency'),
                                    Type.Literal('PremierCounter'),
                                    Type.Literal('VideoBanking'),
                                    Type.Literal('WheelChairAccess'),
                                  ],
                                  { description: 'Information about mediated branch facilities' },
                                ),
                                {
                                  uniqueItems: true,
                                  description: 'Information about mediated branch facilities',
                                },
                              ),
                            ),
                            BranchName: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 35,
                                description:
                                  'Name by which a party is known and which is usually used to identify that party',
                              }),
                            ),
                            BranchOtherFacilities: Type.Optional(
                              Type.Array(
                                Type.String({
                                  minLength: 1,
                                  maxLength: 350,
                                  description: 'maxLength 350 text',
                                }),
                                {
                                  description:
                                    'Any other facilities not mentioned in BranchFacilitiesName',
                                },
                              ),
                            ),
                            BranchOtherMediatedServices: Type.Optional(
                              Type.Array(
                                Type.String({
                                  minLength: 1,
                                  maxLength: 350,
                                  description: 'maxLength 350 text',
                                }),
                                {
                                  description:
                                    'Mediated Services not described in BranchMediatedServiceName',
                                },
                              ),
                            ),
                            BranchOtherSelfServices: Type.Optional(
                              Type.Array(
                                Type.String({
                                  minLength: 1,
                                  maxLength: 350,
                                  description: 'maxLength 350 text',
                                }),
                                {
                                  description:
                                    'Self Services not described in BranchSelfServeServiceName',
                                },
                              ),
                            ),
                            BranchPhoto: Type.Optional(
                              Type.String({
                                format: 'uri',
                                description: 'Image related to the branch',
                              }),
                            ),
                            BranchSelfServeServiceName: Type.Optional(
                              Type.Array(
                                Type.Union(
                                  [
                                    Type.Literal('AccountVerificationService'),
                                    Type.Literal('AssistedServiceCounter'),
                                    Type.Literal('BusinessDepositTerminal'),
                                    Type.Literal('CashChequeDepositMachineCoin'),
                                    Type.Literal('CashChequeDepositMachineNoCoin'),
                                    Type.Literal('ExternalAtmAudio'),
                                    Type.Literal('ExternalAtmNoAudio'),
                                    Type.Literal('ExternalQuickServicePoint'),
                                    Type.Literal('InternalAtmAudio'),
                                    Type.Literal('InternalAtmNoAudio'),
                                    Type.Literal('InternalQuickServicePoint'),
                                    Type.Literal('LodgementDevice'),
                                    Type.Literal('OnlineBankingPoint'),
                                    Type.Literal('QuickDeposit'),
                                    Type.Literal('SaturdayCounterService'),
                                    Type.Literal('SelfServiceAccountOpening'),
                                    Type.Literal('StatementPrinter'),
                                  ],
                                  { description: 'Information about self service branch services' },
                                ),
                                { uniqueItems: true },
                              ),
                            ),
                            BranchType: Type.Union(
                              [Type.Literal('Physical'), Type.Literal('Mobile')],
                              { description: 'Information on the type of branch' },
                            ),
                            CustomerSegment: Type.Array(
                              Type.Union(
                                [
                                  Type.Literal('Business'),
                                  Type.Literal('Corporate'),
                                  Type.Literal('Personal'),
                                  Type.Literal('Premier'),
                                  Type.Literal('Private'),
                                  Type.Literal('Select'),
                                  Type.Literal('SME'),
                                  Type.Literal('Wealth'),
                                ],
                                {
                                  description:
                                    'Customer segment which the branch is able to service',
                                },
                              ),
                              {
                                uniqueItems: true,
                                description: 'Customer segment which the branch is able to service',
                              },
                            ),
                            DaysOfTheWeek: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 35,
                                description:
                                  'Description on when the mobile branch is available. e.g. The weekend of Glastonbury festival; or Mondays and during the shrimp season also Wednesdays',
                              }),
                            ),
                            DepartureTime: Type.Optional(
                              Type.String({
                                pattern:
                                  '^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\\d{3})|(^24:00:00\\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$',
                                description: 'Time that the mobile branch is scheduled to depart',
                              }),
                            ),
                            FaxNumber: Type.Optional(
                              Type.Array(
                                Type.String({
                                  pattern: '^[+][0-9]{1,3}-[0-9()+-]{1,30}$',
                                  description:
                                    'Collection of information that identifies a phone number, as defined by telecom services.',
                                }),
                                {
                                  description:
                                    'Collection of information that identifies a FAX number, as defined by telecom services.',
                                },
                              ),
                            ),
                            GeographicLocation: Type.Optional(
                              Type.Object(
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
                            ),
                            OpeningTimes: Type.Array(
                              Type.Object({
                                ClosingTime: Type.String({
                                  pattern:
                                    '^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\\d{3})|(^24:00:00\\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$',
                                  description:
                                    'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                                }),
                                OpeningDay: Type.Union(
                                  [
                                    Type.Literal('Monday'),
                                    Type.Literal('Tuesday'),
                                    Type.Literal('Wednesday'),
                                    Type.Literal('Thursday'),
                                    Type.Literal('Friday'),
                                    Type.Literal('Saturday'),
                                    Type.Literal('Sunday'),
                                    Type.Literal('Public and Bank Holiday'),
                                  ],
                                  { description: 'Day of the week' },
                                ),
                                OpeningTime: Type.String({
                                  pattern:
                                    '^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\\d{3})|(^24:00:00\\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$',
                                  description:
                                    'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                                }),
                                UnavailableFinishTime: Type.Optional(
                                  Type.String({
                                    pattern:
                                      '^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\\d{3})|(^24:00:00\\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$',
                                    description:
                                      'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                                  }),
                                ),
                                UnavailableStartTime: Type.Optional(
                                  Type.String({
                                    pattern:
                                      '^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\\d{3})|(^24:00:00\\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$',
                                    description:
                                      'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                                  }),
                                ),
                              }),
                              { minItems: 1, description: 'Branch Opening Times' },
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
                            ParkingLocation: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description:
                                  'Place where the mobile branch is located, such as between the news agent and the church.',
                              }),
                            ),
                            PlannedBranchClosure: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    EndDate: Type.Optional(
                                      Type.String({
                                        pattern:
                                          '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                        description:
                                          'Date when a branch is due to re-open following temporary closure',
                                      }),
                                    ),
                                    StartDate: Type.Optional(
                                      Type.String({
                                        pattern:
                                          '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                        description:
                                          'Date when a branch is due to close temporarily or permanently',
                                      }),
                                    ),
                                  },
                                  {
                                    additionalProperties: false,
                                    description: 'Planned branch closure',
                                  },
                                ),
                              ),
                            ),
                            StopName: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 15,
                                description: 'Name of the stop of the mobile branch',
                              }),
                            ),
                            TelephoneNumber: Type.String({
                              pattern: '^[+][0-9]{1,3}-[0-9()+-]{1,30}$',
                              description:
                                'Collection of information that identifies a phone number, as defined by telecom services.',
                            }),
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
          description: 'Successful response with a list of `Branch` data',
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
      tags: ['Branch'],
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
    '/branches',
    describeRoute({
      description: 'Gets header information on the current set of `Branch` data',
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
      tags: ['Branch'],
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
