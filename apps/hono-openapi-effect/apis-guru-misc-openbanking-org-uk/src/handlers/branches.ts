import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            ATMAtBranch: Schema.Boolean.annotate({
                              description: 'Indicated whether an ATM is at the branch',
                            }),
                            AccessibilityTypes: Schema.optionalKey(
                              Schema.Literals([
                                'AudioCashMachine',
                                'AutomaticDoors',
                                'ChairAccess',
                                'DriveThru',
                                'ExternalRamp',
                                'InductionLoop',
                                'InternalRamp',
                                'LevelAccess',
                                'LowerLevelCounter',
                                'WheelchairAccess',
                              ]).annotate({ description: 'Information about the accessibility' }),
                            ),
                            Address: Schema.StructWithRest(
                              Schema.Struct({
                                BuildingNumberOrName: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 350, {
                                      expected: 'a string of at most 350 characters',
                                    }),
                                  ).annotate({
                                    description:
                                      'Number or Name that identifies the position of a building on a street',
                                  }),
                                ),
                                Country: Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate(
                                  { description: 'Nation with its own government' },
                                ),
                                CountrySubDivision: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 35, {
                                      expected: 'a string of at most 35 characters',
                                    }),
                                  ).annotate({
                                    description:
                                      'Identifies a subdivision of a country such as state, region, county',
                                  }),
                                ),
                                OptionalAddressField: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 350, {
                                      expected: 'a string of at most 350 characters',
                                    }),
                                  ).annotate({ description: 'Directions for customers' }),
                                ),
                                PostCode: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 16, {
                                      expected: 'a string of at most 16 characters',
                                    }),
                                  ).annotate({
                                    description:
                                      'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail',
                                  }),
                                ),
                                StreetName: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 70, {
                                      expected: 'a string of at most 70 characters',
                                    }),
                                  ).annotate({ description: 'Name of a street or thoroughfare' }),
                                ),
                                TownName: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 35, {
                                      expected: 'a string of at most 35 characters',
                                    }),
                                  ).annotate({
                                    description:
                                      'Name of a built-up area, with defined boundaries, and a local government',
                                  }),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            )
                              .check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    [
                                      'BuildingNumberOrName',
                                      'Country',
                                      'CountrySubDivision',
                                      'OptionalAddressField',
                                      'PostCode',
                                      'StreetName',
                                      'TownName',
                                    ].includes(key),
                                  ),
                                ),
                              )
                              .annotate({ description: 'Postal Address' }),
                            AlternatePhone: Schema.optionalKey(
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    AlternateTelephoneNumber: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^[+][0-9]{1,3}-[0-9()+-]{1,30}$/),
                                      ).annotate({
                                        description:
                                          'Collection of information that identifies a phone number, as defined by telecom services.',
                                      }),
                                    ),
                                    AlternateTelephoneNumberDescription: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length >= 1, {
                                          expected: 'a string of at least 1 character',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 35, {
                                          expected: 'a string of at most 35 characters',
                                        }),
                                      ).annotate({
                                        description: 'Description of the telephone number',
                                      }),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                )
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'AlternateTelephoneNumber',
                                          'AlternateTelephoneNumberDescription',
                                        ].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({ description: 'Alternative Phone Number' }),
                              ),
                            ),
                            ArrivalTime: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                                ),
                              ).annotate({
                                description: 'Time that the mobile branch is scheduled to arrive',
                              }),
                            ),
                            BranchDescription: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 140, {
                                  expected: 'a string of at most 140 characters',
                                }),
                              ).annotate({ description: 'Description of the branch' }),
                            ),
                            BranchFacilitiesName: Schema.optionalKey(
                              Schema.Array(
                                Schema.Literals([
                                  'BusinessITSupport',
                                  'CollectionLockers',
                                  'MeetingRooms',
                                  'Parking',
                                  'Wifi',
                                ]).annotate({ description: 'Information about branch facilities' }),
                              )
                                .check(Schema.isUnique())
                                .annotate({ description: 'Information about branch facilities' }),
                            ),
                            BranchIdentification: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 35, {
                                expected: 'a string of at most 35 characters',
                              }),
                            ).annotate({
                              description:
                                'Unique and unambiguous identification of a retail branch of a financial institution',
                            }),
                            BranchMediatedServiceName: Schema.optionalKey(
                              Schema.Array(
                                Schema.Literals([
                                  'BureauDeChange',
                                  'BusinessCounter',
                                  'CardIssuanceFacility',
                                  'CounterServices',
                                  'DriveThru',
                                  'MortgageAdvisor',
                                  'NightSafe',
                                  'OnDemandCurrency',
                                  'PremierCounter',
                                  'VideoBanking',
                                  'WheelChairAccess',
                                ]).annotate({
                                  description: 'Information about mediated branch facilities',
                                }),
                              )
                                .check(Schema.isUnique())
                                .annotate({
                                  description: 'Information about mediated branch facilities',
                                }),
                            ),
                            BranchName: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 35, {
                                  expected: 'a string of at most 35 characters',
                                }),
                              ).annotate({
                                description:
                                  'Name by which a party is known and which is usually used to identify that party',
                              }),
                            ),
                            BranchOtherFacilities: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 350, {
                                    expected: 'a string of at most 350 characters',
                                  }),
                                ).annotate({ description: 'maxLength 350 text' }),
                              ).annotate({
                                description:
                                  'Any other facilities not mentioned in BranchFacilitiesName',
                              }),
                            ),
                            BranchOtherMediatedServices: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 350, {
                                    expected: 'a string of at most 350 characters',
                                  }),
                                ).annotate({ description: 'maxLength 350 text' }),
                              ).annotate({
                                description:
                                  'Mediated Services not described in BranchMediatedServiceName',
                              }),
                            ),
                            BranchOtherSelfServices: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 350, {
                                    expected: 'a string of at most 350 characters',
                                  }),
                                ).annotate({ description: 'maxLength 350 text' }),
                              ).annotate({
                                description:
                                  'Self Services not described in BranchSelfServeServiceName',
                              }),
                            ),
                            BranchPhoto: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => URL.canParse(input)),
                              ).annotate({ description: 'Image related to the branch' }),
                            ),
                            BranchSelfServeServiceName: Schema.optionalKey(
                              Schema.Array(
                                Schema.Literals([
                                  'AccountVerificationService',
                                  'AssistedServiceCounter',
                                  'BusinessDepositTerminal',
                                  'CashChequeDepositMachineCoin',
                                  'CashChequeDepositMachineNoCoin',
                                  'ExternalAtmAudio',
                                  'ExternalAtmNoAudio',
                                  'ExternalQuickServicePoint',
                                  'InternalAtmAudio',
                                  'InternalAtmNoAudio',
                                  'InternalQuickServicePoint',
                                  'LodgementDevice',
                                  'OnlineBankingPoint',
                                  'QuickDeposit',
                                  'SaturdayCounterService',
                                  'SelfServiceAccountOpening',
                                  'StatementPrinter',
                                ]).annotate({
                                  description: 'Information about self service branch services',
                                }),
                              ).check(Schema.isUnique()),
                            ),
                            BranchType: Schema.Literals(['Physical', 'Mobile']).annotate({
                              description: 'Information on the type of branch',
                            }),
                            CustomerSegment: Schema.Array(
                              Schema.Literals([
                                'Business',
                                'Corporate',
                                'Personal',
                                'Premier',
                                'Private',
                                'Select',
                                'SME',
                                'Wealth',
                              ]).annotate({
                                description: 'Customer segment which the branch is able to service',
                              }),
                            )
                              .check(Schema.isUnique())
                              .annotate({
                                description: 'Customer segment which the branch is able to service',
                              }),
                            DaysOfTheWeek: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 35, {
                                  expected: 'a string of at most 35 characters',
                                }),
                              ).annotate({
                                description:
                                  'Description on when the mobile branch is available. e.g. The weekend of Glastonbury festival; or Mondays and during the shrimp season also Wednesdays',
                              }),
                            ),
                            DepartureTime: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                                ),
                              ).annotate({
                                description: 'Time that the mobile branch is scheduled to depart',
                              }),
                            ),
                            FaxNumber: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.check(
                                  Schema.isPattern(/^[+][0-9]{1,3}-[0-9()+-]{1,30}$/),
                                ).annotate({
                                  description:
                                    'Collection of information that identifies a phone number, as defined by telecom services.',
                                }),
                              ).annotate({
                                description:
                                  'Collection of information that identifies a FAX number, as defined by telecom services.',
                              }),
                            ),
                            GeographicLocation: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  Latitude: Schema.String.check(
                                    Schema.isPattern(/^-?\d{1,3}\.\d{1,8}$/),
                                  ).annotate({
                                    description:
                                      'The Latitude measured in decimal format according to ISO 213',
                                  }),
                                  Longitude: Schema.String.check(
                                    Schema.isPattern(/^-?\d{1,3}\.\d{1,8}$/),
                                  ).annotate({
                                    description:
                                      'The longitude measured in decimal format according to ISO 213',
                                  }),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['Latitude', 'Longitude'].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({ description: 'Geographic Coordinates' }),
                            ),
                            OpeningTimes: Schema.Array(
                              Schema.Struct({
                                ClosingTime: Schema.String.check(
                                  Schema.isPattern(
                                    /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                                  ),
                                ).annotate({
                                  description:
                                    'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                                }),
                                OpeningDay: Schema.Literals([
                                  'Monday',
                                  'Tuesday',
                                  'Wednesday',
                                  'Thursday',
                                  'Friday',
                                  'Saturday',
                                  'Sunday',
                                  'Public and Bank Holiday',
                                ]).annotate({ description: 'Day of the week' }),
                                OpeningTime: Schema.String.check(
                                  Schema.isPattern(
                                    /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                                  ),
                                ).annotate({
                                  description:
                                    'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                                }),
                                UnavailableFinishTime: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                                    ),
                                  ).annotate({
                                    description:
                                      'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                                  }),
                                ),
                                UnavailableStartTime: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                                    ),
                                  ).annotate({
                                    description:
                                      'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                                  }),
                                ),
                              }),
                            )
                              .check(Schema.isMinLength(1))
                              .annotate({ description: 'Branch Opening Times' }),
                            Organisation: Schema.StructWithRest(
                              Schema.Struct({
                                Brand: Schema.StructWithRest(
                                  Schema.Struct({
                                    TrademarkID: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 35, {
                                        expected: 'a string of at most 35 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                                    }),
                                    TrademarkIPOCode: Schema.Literals(['UK', 'EU']).annotate({
                                      description:
                                        'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                                    }),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                )
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['TrademarkID', 'TrademarkIPOCode'].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({ description: 'Brand' }),
                                ParentOrganisation: Schema.StructWithRest(
                                  Schema.Struct({
                                    BIC: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/,
                                        ),
                                      ).annotate({ description: 'The BIC from the organisation' }),
                                    ),
                                    LEI: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^[A-Z0-9]{18,18}[0-9]{2,2}$/),
                                      ).annotate({ description: 'The LEI ID of the organisation' }),
                                    ),
                                    OrganisationName: Schema.StructWithRest(
                                      Schema.Struct({
                                        LegalName: Schema.String.check(
                                          Schema.makeFilter((input) => [...input].length >= 1, {
                                            expected: 'a string of at least 1 character',
                                          }),
                                          Schema.makeFilter((input) => [...input].length <= 35, {
                                            expected: 'a string of at most 35 characters',
                                          }),
                                        ).annotate({
                                          description: 'Legal Name of the organisation',
                                        }),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['LegalName'].includes(key),
                                          ),
                                        ),
                                      )
                                      .annotate({ description: 'Organisation Name' }),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                )
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['BIC', 'LEI', 'OrganisationName'].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({ description: 'Parent organisation' }),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            )
                              .check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['Brand', 'ParentOrganisation'].includes(key),
                                  ),
                                ),
                              )
                              .annotate({ description: 'Organisation' }),
                            ParkingLocation: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({
                                description:
                                  'Place where the mobile branch is located, such as between the news agent and the church.',
                              }),
                            ),
                            PlannedBranchClosure: Schema.optionalKey(
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    EndDate: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                        ),
                                      ).annotate({
                                        description:
                                          'Date when a branch is due to re-open following temporary closure',
                                      }),
                                    ),
                                    StartDate: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                        ),
                                      ).annotate({
                                        description:
                                          'Date when a branch is due to close temporarily or permanently',
                                      }),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                )
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['EndDate', 'StartDate'].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({ description: 'Planned branch closure' }),
                              ),
                            ),
                            StopName: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 15, {
                                  expected: 'a string of at most 15 characters',
                                }),
                              ).annotate({ description: 'Name of the stop of the mobile branch' }),
                            ),
                            TelephoneNumber: Schema.String.check(
                              Schema.isPattern(/^[+][0-9]{1,3}-[0-9()+-]{1,30}$/),
                            ).annotate({
                              description:
                                'Collection of information that identifies a phone number, as defined by telecom services.',
                            }),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'ATMAtBranch',
                                'AccessibilityTypes',
                                'Address',
                                'AlternatePhone',
                                'ArrivalTime',
                                'BranchDescription',
                                'BranchFacilitiesName',
                                'BranchIdentification',
                                'BranchMediatedServiceName',
                                'BranchName',
                                'BranchOtherFacilities',
                                'BranchOtherMediatedServices',
                                'BranchOtherSelfServices',
                                'BranchPhoto',
                                'BranchSelfServeServiceName',
                                'BranchType',
                                'CustomerSegment',
                                'DaysOfTheWeek',
                                'DepartureTime',
                                'FaxNumber',
                                'GeographicLocation',
                                'OpeningTimes',
                                'Organisation',
                                'ParkingLocation',
                                'PlannedBranchClosure',
                                'StopName',
                                'TelephoneNumber',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      meta: Schema.StructWithRest(
                        Schema.Struct({
                          Agreement: Schema.Literal(
                            'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions',
                          ),
                          LastUpdated: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          License: Schema.Literal(
                            'https://www.openbanking.org.uk/open-licence',
                          ).annotate({ description: 'Open Banking License' }),
                          TermsOfUse: Schema.Literal(
                            'https://www.openbanking.org.uk/terms',
                          ).annotate({ description: 'Open Banking Terms of Use' }),
                          TotalResults: Schema.Number.check(Schema.isInt()),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'Agreement',
                              'LastUpdated',
                              'License',
                              'TermsOfUse',
                              'TotalResults',
                            ].includes(key),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'meta'].includes(key)),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.Literal(
                        'You have sent a request which could not be understood.',
                      ),
                      status: Schema.Literal('400'),
                      title: Schema.Literal('Bad request'),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['description', 'status', 'title'].includes(key),
                      ),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.Literal(
                        'Your client has failed to submit a request, and a timeout has occurred.',
                      ),
                      status: Schema.Literal('408'),
                      title: Schema.Literal('Client timeout'),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['description', 'status', 'title'].includes(key),
                      ),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.Literal(
                        'You have requested this resource too often. Slow down.',
                      ),
                      status: Schema.Literal('429'),
                      title: Schema.Literal('Too many requests'),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['description', 'status', 'title'].includes(key),
                      ),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.Literal(
                        'An error occurred on the server. No further information is available.',
                      ),
                      status: Schema.Literal('500'),
                      title: Schema.Literal('Internal server error'),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['description', 'status', 'title'].includes(key),
                      ),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.Literal('The service is temporarily unavailable.'),
                      status: Schema.Literal('503'),
                      title: Schema.Literal('Service temporarily unavailable'),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['description', 'status', 'title'].includes(key),
                      ),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.String.annotate({
                        description: 'Further details describing the error',
                      }),
                      status: Schema.String.annotate({
                        description: 'This corresponds to the HTTP status code',
                      }),
                      title: Schema.String.annotate({
                        description: 'A short title of the type of error',
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['description', 'status', 'title'].includes(key),
                      ),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-modified-since': Schema.optionalKey(Schema.String),
          'if-none-match': Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'No response',
        },
      },
      tags: ['Branch'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-modified-since': Schema.optionalKey(Schema.String),
          'if-none-match': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
