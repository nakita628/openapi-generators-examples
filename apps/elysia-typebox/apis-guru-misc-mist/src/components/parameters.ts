import { t } from 'elysia'

export const AdminIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const AlarmIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const AlarmtemplateIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const ApitokenIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const AptemplateIdParamsSchema = t.String({ format: 'uuid' })

export const AssetIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const AssetfilterIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const BeaconIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const ClientMacParamsSchema = t.String({
  pattern: '^[0-9a-fA-F]{12}$',
  example: '0000000000ab',
})

export const CountryCodeParamsSchema = t.String({ pattern: '^[a-zA-Z]{2}$', example: 'US' })

export const DeviceIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const DeviceMacParamsSchema = t.String({
  pattern: '^[0-9a-fA-F]{12}$',
  example: '0000000000ab',
})

export const DeviceprofileIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const DurationParamsSchema = t.String({ example: '10m', default: '1d' })

export const EndParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })

export const EvpnTopologyIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const GatewaytemplateIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const GuestMacParamsSchema = t.String({
  pattern: '^[0-9a-fA-F]{12}$',
  example: '0000000000ab',
})

export const ImageNameParamsSchema = t.String()

export const IntervalParamsSchema = t.String({ example: '10m' })

export const InviteIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const IpParamsSchema = t.String({ format: 'ipv4', example: '192.168.1.1' })

export const LimitParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })

export const MapIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const MetricParamsSchema = t.String()

export const MspIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const MxclusterIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const MxedgeIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const MxtunnelIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const NacruleIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const NactagIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const NameParamsSchema = t.String({ default: '' })

export const NetworkIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const NetworktemplateIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const OrgIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const OrggroupIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const PageParamsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })

export const PskIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const PskIdQueryParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const PskportalIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const QParamsSchema = t.String({ example: 'search', default: '' })

export const ResolutionParamsSchema = t.UnionEnum(['default', 'fine'], { default: 'default' })

export const RfdiagIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const RftemplateIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const RogueBssidParamsSchema = t.String({
  pattern: '^[0-9a-fA-F]{12}$',
  example: '0000000000ab',
})

export const RogueTypeParamsSchema = t.UnionEnum(['honeypot', 'lan', 'others', 'spoof'], {
  default: undefined,
})

export const RssizoneIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const SdkclientIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const SdkinviteIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const SdktemplateIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const SecpolicyIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const SecretParamsSchema = t.String()

export const ServiceIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const ServicepolicyIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const SiteIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const SiteNameParamsSchema = t.String()

export const SitegroupIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const SitetemplateIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const SsoIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const SsoroleIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const StartParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })

export const TemplateIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const TicketIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const TokenParamsSchema = t.String()

export const UisettingIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const UpgradeIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const VbeaconIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const VpnIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const WebhookIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const WlanIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const WxrulesIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const WxtagIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const WxtunnelIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const ZoneIdParamsSchema = t.String({
  format: 'uuid',
  example: '000000ab-00ab-00ab-00ab-0000000000ab',
})

export const ZoneTypeParamsSchema = t.UnionEnum(['zones', 'rssizones'], { default: undefined })
