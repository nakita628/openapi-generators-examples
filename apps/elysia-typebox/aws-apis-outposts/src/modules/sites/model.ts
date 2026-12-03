import { t, type UnwrapSchema } from 'elysia'
import {
  AddressLine1Schema,
  AddressLine2Schema,
  AddressLine3Schema,
  CitySchema,
  ContactNameSchema,
  ContactPhoneNumberSchema,
  CountryCodeSchema,
  DistrictOrCountySchema,
  FiberOpticCableTypeSchema,
  MaximumSupportedWeightLbsSchema,
  MunicipalitySchema,
  OpticalStandardSchema,
  PostalCodeSchema,
  PowerConnectorSchema,
  PowerDrawKvaSchema,
  PowerFeedDropSchema,
  PowerPhaseSchema,
  StateOrRegionSchema,
  TagValueSchema,
  UplinkCountSchema,
  UplinkGbpsSchema,
} from '../../components/schemas'

export const SitesModel = {
  ListSitesQuery: t.Object({
    NextToken: t.Optional(
      t.String({
        pattern: '^(\\d+)##(\\S+)$',
        minLength: 1,
        maxLength: 2048,
        description: 'The pagination token.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'The maximum page size.' }),
    ),
    OperatingAddressCountryCodeFilter: t.Optional(
      t.Array(t.String({ pattern: '^[A-Z]{2}$', minLength: 2, maxLength: 2 })),
    ),
    OperatingAddressStateOrRegionFilter: t.Optional(
      t.Array(t.String({ pattern: '^\\S[\\S ]*$', minLength: 1, maxLength: 50 })),
    ),
    OperatingAddressCityFilter: t.Optional(
      t.Array(t.String({ pattern: '^\\S[\\S ]*$', minLength: 1, maxLength: 50 })),
    ),
  }),
  ListSitesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSiteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSiteBody: t.Object({
    Name: t.String({
      pattern: '^[\\S ]+$',
      minLength: 1,
      maxLength: 1000,
      description: 'The name of the site.',
    }),
    Description: t.Optional(
      t.String({
        pattern: '^[\\S ]+$',
        minLength: 1,
        maxLength: 1001,
        description: 'The description of the site.',
      }),
    ),
    Notes: t.Optional(
      t.String({
        pattern: '^[\\S \\n]+$',
        minLength: 1,
        maxLength: 2000,
        description:
          'Additional information that you provide about site access requirements, electrician scheduling, personal protective equipment, or regulation of equipment materials that could affect your installation process. ',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: ' The tags to apply to a site. ',
      }),
    ),
    OperatingAddress: t.Optional(
      t.Object(
        {
          ContactName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
          ContactPhoneNumber: t.Optional(t.Intersect([ContactPhoneNumberSchema, t.Unknown()])),
          AddressLine1: t.Optional(t.Intersect([AddressLine1Schema, t.Unknown()])),
          AddressLine2: t.Optional(t.Intersect([AddressLine2Schema, t.Unknown()])),
          AddressLine3: t.Optional(t.Intersect([AddressLine3Schema, t.Unknown()])),
          City: t.Optional(t.Intersect([CitySchema, t.Unknown()])),
          StateOrRegion: t.Optional(t.Intersect([StateOrRegionSchema, t.Unknown()])),
          DistrictOrCounty: t.Optional(t.Intersect([DistrictOrCountySchema, t.Unknown()])),
          PostalCode: t.Optional(t.Intersect([PostalCodeSchema, t.Unknown()])),
          CountryCode: t.Optional(t.Intersect([CountryCodeSchema, t.Unknown()])),
          Municipality: t.Optional(t.Intersect([MunicipalitySchema, t.Unknown()])),
        },
        { description: ' Information about an address. ' },
      ),
    ),
    ShippingAddress: t.Optional(
      t.Object(
        {
          ContactName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
          ContactPhoneNumber: t.Optional(t.Intersect([ContactPhoneNumberSchema, t.Unknown()])),
          AddressLine1: t.Optional(t.Intersect([AddressLine1Schema, t.Unknown()])),
          AddressLine2: t.Optional(t.Intersect([AddressLine2Schema, t.Unknown()])),
          AddressLine3: t.Optional(t.Intersect([AddressLine3Schema, t.Unknown()])),
          City: t.Optional(t.Intersect([CitySchema, t.Unknown()])),
          StateOrRegion: t.Optional(t.Intersect([StateOrRegionSchema, t.Unknown()])),
          DistrictOrCounty: t.Optional(t.Intersect([DistrictOrCountySchema, t.Unknown()])),
          PostalCode: t.Optional(t.Intersect([PostalCodeSchema, t.Unknown()])),
          CountryCode: t.Optional(t.Intersect([CountryCodeSchema, t.Unknown()])),
          Municipality: t.Optional(t.Intersect([MunicipalitySchema, t.Unknown()])),
        },
        { description: ' Information about an address. ' },
      ),
    ),
    RackPhysicalProperties: t.Optional(
      t.Object(
        {
          PowerDrawKva: t.Optional(t.Intersect([PowerDrawKvaSchema, t.Unknown()])),
          PowerPhase: t.Optional(t.Intersect([PowerPhaseSchema, t.Unknown()])),
          PowerConnector: t.Optional(t.Intersect([PowerConnectorSchema, t.Unknown()])),
          PowerFeedDrop: t.Optional(t.Intersect([PowerFeedDropSchema, t.Unknown()])),
          UplinkGbps: t.Optional(t.Intersect([UplinkGbpsSchema, t.Unknown()])),
          UplinkCount: t.Optional(t.Intersect([UplinkCountSchema, t.Unknown()])),
          FiberOpticCableType: t.Optional(t.Intersect([FiberOpticCableTypeSchema, t.Unknown()])),
          OpticalStandard: t.Optional(t.Intersect([OpticalStandardSchema, t.Unknown()])),
          MaximumSupportedWeightLbs: t.Optional(
            t.Intersect([MaximumSupportedWeightLbsSchema, t.Unknown()]),
          ),
        },
        {
          description:
            ' Information about the physical and logistical details for racks at sites. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. ',
        },
      ),
    ),
  }),
  GetSiteParams: t.Object({
    SiteId: t.String({
      pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
      minLength: 1,
      maxLength: 255,
      description: 'The ID of the site.',
    }),
  }),
  GetSiteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteSiteParams: t.Object({
    SiteId: t.String({
      pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
      minLength: 1,
      maxLength: 255,
      description: 'The ID of the site.',
    }),
  }),
  DeleteSiteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSiteParams: t.Object({
    SiteId: t.String({
      pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
      minLength: 1,
      maxLength: 255,
      description: 'The ID of the site.',
    }),
  }),
  UpdateSiteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSiteBody: t.Object({
    Name: t.Optional(
      t.String({
        pattern: '^[\\S ]+$',
        minLength: 1,
        maxLength: 1000,
        description: 'The name of the site.',
      }),
    ),
    Description: t.Optional(
      t.String({
        pattern: '^[\\S ]+$',
        minLength: 1,
        maxLength: 1001,
        description: 'The description of the site.',
      }),
    ),
    Notes: t.Optional(
      t.String({
        pattern: '^[\\S \\n]+$',
        minLength: 1,
        maxLength: 2000,
        description: 'Notes about a site.',
      }),
    ),
  }),
  GetSiteAddressParams: t.Object({
    SiteId: t.String({
      pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
      minLength: 1,
      maxLength: 255,
      description: 'The ID of the site.',
    }),
  }),
  GetSiteAddressQuery: t.Object({
    AddressType: t.UnionEnum(['SHIPPING_ADDRESS', 'OPERATING_ADDRESS'], { default: undefined }),
  }),
  GetSiteAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSiteAddressParams: t.Object({
    SiteId: t.String({
      pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
      minLength: 1,
      maxLength: 255,
      description: 'The ID of the site.',
    }),
  }),
  UpdateSiteAddressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSiteAddressBody: t.Object({
    AddressType: t.UnionEnum(['SHIPPING_ADDRESS', 'OPERATING_ADDRESS'], {
      description: ' The type of the address. ',
      default: undefined,
    }),
    Address: t.Object(
      {
        ContactName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
        ContactPhoneNumber: t.Optional(t.Intersect([ContactPhoneNumberSchema, t.Unknown()])),
        AddressLine1: t.Optional(t.Intersect([AddressLine1Schema, t.Unknown()])),
        AddressLine2: t.Optional(t.Intersect([AddressLine2Schema, t.Unknown()])),
        AddressLine3: t.Optional(t.Intersect([AddressLine3Schema, t.Unknown()])),
        City: t.Optional(t.Intersect([CitySchema, t.Unknown()])),
        StateOrRegion: t.Optional(t.Intersect([StateOrRegionSchema, t.Unknown()])),
        DistrictOrCounty: t.Optional(t.Intersect([DistrictOrCountySchema, t.Unknown()])),
        PostalCode: t.Optional(t.Intersect([PostalCodeSchema, t.Unknown()])),
        CountryCode: t.Optional(t.Intersect([CountryCodeSchema, t.Unknown()])),
        Municipality: t.Optional(t.Intersect([MunicipalitySchema, t.Unknown()])),
      },
      { description: ' Information about an address. ' },
    ),
  }),
  UpdateSiteRackPhysicalPropertiesParams: t.Object({
    SiteId: t.String({
      pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:site/)?(os-[a-f0-9]{17})$',
      minLength: 1,
      maxLength: 255,
      description: 'The ID of the site.',
    }),
  }),
  UpdateSiteRackPhysicalPropertiesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSiteRackPhysicalPropertiesBody: t.Object({
    PowerDrawKva: t.Optional(
      t.UnionEnum(['POWER_5_KVA', 'POWER_10_KVA', 'POWER_15_KVA', 'POWER_30_KVA'], {
        description:
          'The power draw, in kVA, available at the hardware placement position for the rack.',
        default: undefined,
      }),
    ),
    PowerPhase: t.Optional(
      t.UnionEnum(['SINGLE_PHASE', 'THREE_PHASE'], {
        description:
          '<p>The power option that you can provide for hardware. </p> <ul> <li> <p>Single-phase AC feed: 200 V to 277 V, 50 Hz or 60 Hz</p> </li> <li> <p>Three-phase AC feed: 346 V to 480 V, 50 Hz or 60 Hz</p> </li> </ul>',
        default: undefined,
      }),
    ),
    PowerConnector: t.Optional(
      t.UnionEnum(['L6_30P', 'IEC309', 'AH530P7W', 'AH532P6W'], {
        description:
          '<p>The power connector that Amazon Web Services should plan to provide for connections to the hardware. Note the correlation between <code>PowerPhase</code> and <code>PowerConnector</code>. </p> <ul> <li> <p>Single-phase AC feed</p> <ul> <li> <p> <b>L6-30P</b> – (common in US); 30A; single phase</p> </li> <li> <p> <b>IEC309 (blue)</b> – P+N+E, 6hr; 32 A; single phase</p> </li> </ul> </li> <li> <p>Three-phase AC feed</p> <ul> <li> <p> <b>AH530P7W (red)</b> – 3P+N+E, 7hr; 30A; three phase</p> </li> <li> <p> <b>AH532P6W (red)</b> – 3P+N+E, 6hr; 32A; three phase</p> </li> </ul> </li> </ul>',
        default: undefined,
      }),
    ),
    PowerFeedDrop: t.Optional(
      t.UnionEnum(['ABOVE_RACK', 'BELOW_RACK'], {
        description: 'Indicates whether the power feed comes above or below the rack. ',
        default: undefined,
      }),
    ),
    UplinkGbps: t.Optional(
      t.UnionEnum(['UPLINK_1G', 'UPLINK_10G', 'UPLINK_40G', 'UPLINK_100G'], {
        description: 'The uplink speed the rack should support for the connection to the Region. ',
        default: undefined,
      }),
    ),
    UplinkCount: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            '<p>Racks come with two Outpost network devices. Depending on the supported uplink speed at the site, the Outpost network devices provide a variable number of uplinks. Specify the number of uplinks for each Outpost network device that you intend to use to connect the rack to your network. Note the correlation between <code>UplinkGbps</code> and <code>UplinkCount</code>. </p> <ul> <li> <p>1Gbps - Uplinks available: 1, 2, 4, 6, 8</p> </li> <li> <p>10Gbps - Uplinks available: 1, 2, 4, 8, 12, 16</p> </li> <li> <p>40 and 100 Gbps- Uplinks available: 1, 2, 4</p> </li> </ul>',
          default: undefined,
        },
      ),
    ),
    FiberOpticCableType: t.Optional(
      t.UnionEnum(['SINGLE_MODE', 'MULTI_MODE'], {
        description: 'The type of fiber that you will use to attach the Outpost to your network. ',
        default: undefined,
      }),
    ),
    OpticalStandard: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            '<p>The type of optical standard that you will use to attach the Outpost to your network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. </p> <ul> <li> <p> <code>OPTIC_10GBASE_SR</code>: 10GBASE-SR</p> </li> <li> <p> <code>OPTIC_10GBASE_IR</code>: 10GBASE-IR</p> </li> <li> <p> <code>OPTIC_10GBASE_LR</code>: 10GBASE-LR</p> </li> <li> <p> <code>OPTIC_40GBASE_SR</code>: 40GBASE-SR</p> </li> <li> <p> <code>OPTIC_40GBASE_ESR</code>: 40GBASE-ESR</p> </li> <li> <p> <code>OPTIC_40GBASE_IR4_LR4L</code>: 40GBASE-IR (LR4L)</p> </li> <li> <p> <code>OPTIC_40GBASE_LR4</code>: 40GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100GBASE_SR4</code>: 100GBASE-SR4</p> </li> <li> <p> <code>OPTIC_100GBASE_CWDM4</code>: 100GBASE-CWDM4</p> </li> <li> <p> <code>OPTIC_100GBASE_LR4</code>: 100GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100G_PSM4_MSA</code>: 100G PSM4 MSA</p> </li> <li> <p> <code>OPTIC_1000BASE_LX</code>: 1000Base-LX</p> </li> <li> <p> <code>OPTIC_1000BASE_SX</code> : 1000Base-SX</p> </li> </ul>',
          default: undefined,
        },
      ),
    ),
    MaximumSupportedWeightLbs: t.Optional(
      t.UnionEnum(['NO_LIMIT', 'MAX_1400_LBS', 'MAX_1600_LBS', 'MAX_1800_LBS', 'MAX_2000_LBS'], {
        description:
          'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000lbs. ',
        default: undefined,
      }),
    ),
  }),
} as const

export type SitesModel = { [k in keyof typeof SitesModel]: UnwrapSchema<(typeof SitesModel)[k]> }
