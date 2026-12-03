import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccessibilityRequestSchema = type({
  endpoint_enabled: 'boolean',
  hotword_enabled: 'boolean',
}).configure({ ref: 'AccessibilityRequest' })

export type AccessibilityRequest = typeof AccessibilityRequestSchema.infer

export const DatePatternSchema = type({
  day: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  month: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  year: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'DatePattern' })

export type DatePattern = typeof DatePatternSchema.infer

export const TimePatternSchema = type({
  hour: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  minute: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  second: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'TimePattern' })

export type TimePattern = typeof TimePatternSchema.infer

export const AlarmSchema = type({
  date_pattern: DatePatternSchema,
  fire_time: 'number',
  id: 'string',
  status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  time_pattern: TimePatternSchema,
}).configure({ ref: 'Alarm' })

export type Alarm = typeof AlarmSchema.infer

export const AlarmVolumeRequestSchema = type({
  volume: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'AlarmVolumeRequest' })

export type AlarmVolumeRequest = typeof AlarmVolumeRequestSchema.infer

export const AoghSchema = type({ aogh_api_version: 'string' }).configure({ ref: 'Aogh' })

export type Aogh = typeof AoghSchema.infer

export const AppDeviceIDRequestSchema = type({ app_id: 'string' }).configure({
  ref: 'AppDeviceIDRequest',
})

export type AppDeviceIDRequest = typeof AppDeviceIDRequestSchema.infer

export const AudioSchema = type({ digital: 'boolean' }).configure({ ref: 'Audio' })

export type Audio = typeof AudioSchema.infer

export const BuildInfoSchema = type({
  build_type: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  cast_build_revision: 'string',
  cast_control_version: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  preview_channel_state: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  release_track: 'string',
  system_build_number: 'string',
}).configure({ ref: 'BuildInfo' })

export type BuildInfo = typeof BuildInfoSchema.infer

export const CapabilitiesSchema = type({
  aogh_supported: 'boolean',
  assistant_supported: 'boolean',
  audio_hdr_supported: 'boolean',
  audio_surround_mode_supported: 'boolean',
  ble_supported: 'boolean',
  bluetooth_audio_sink_supported: 'boolean',
  bluetooth_audio_source_supported: 'boolean',
  bluetooth_supported: 'boolean',
  cloudcast_supported: 'boolean',
  content_filters_supported: 'boolean',
  display_supported: 'boolean',
  fdr_supported: 'boolean',
  hdmi_prefer_50hz_supported: 'boolean',
  hdmi_prefer_high_fps_supported: 'boolean',
  hotspot_supported: 'boolean',
  https_setup_supported: 'boolean',
  input_management_supported: 'boolean',
  keep_hotspot_until_connected_supported: 'boolean',
  multi_user_supported: 'boolean',
  multichannel_group_supported: 'boolean',
  multizone_supported: 'boolean',
  night_mode_supported: 'boolean',
  night_mode_supported_v2: 'boolean',
  opencast_supported: 'boolean',
  preview_channel_supported: 'boolean',
  reboot_supported: 'boolean',
  remote_ducking_supported: 'boolean',
  separate_tts_volume_supported: 'boolean',
  setup_supported: 'boolean',
  sleep_mode_supported: 'boolean',
  stats_supported: 'boolean',
  system_sound_effects_supported: 'boolean',
  user_eq_supported: 'boolean',
  wifi_auto_save_supported: 'boolean',
  wifi_regulatory_domain_locked: 'boolean',
  wifi_supported: 'boolean',
}).configure({ ref: 'Capabilities' })

export type Capabilities = typeof CapabilitiesSchema.infer

export const ChangeDiscoverabilityRequestSchema = type({ enable_discovery: 'boolean' }).configure({
  ref: 'ChangeDiscoverabilityRequest',
})

export type ChangeDiscoverabilityRequest = typeof ChangeDiscoverabilityRequestSchema.infer

export const CheckReadyStatusRequestSchema = type({
  play_ready_message: 'boolean',
  user_id: 'string',
}).configure({ ref: 'CheckReadyStatusRequest' })

export type CheckReadyStatusRequest = typeof CheckReadyStatusRequestSchema.infer

export const DeviceSchema = type({
  bond_date: 'number',
  device_class: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  device_type: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_connect_date: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  mac_address: 'string',
  name: 'string',
  rssi: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  service_uuids: 'string[]',
}).configure({ ref: 'Device' })

export type Device = typeof DeviceSchema.infer

export const ConnectedDeviceSchema = type({
  device: DeviceSchema,
  enabled_profiles: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ConnectedDevice' })

export type ConnectedDevice = typeof ConnectedDeviceSchema.infer

export const ConnecttoWiFiNetworkRequestSchema = type({
  bssid: 'string',
  enc_passwd: 'string',
  signal_level: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ssid: 'string',
  wpa_auth: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  wpa_cipher: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ConnecttoWi-FiNetworkRequest' })

export type ConnecttoWiFiNetworkRequest = typeof ConnecttoWiFiNetworkRequestSchema.infer

export const DeleteAlarmsandTimersRequestSchema = type({ ids: 'string[]' }).configure({
  ref: 'DeleteAlarmsandTimersRequest',
})

export type DeleteAlarmsandTimersRequest = typeof DeleteAlarmsandTimersRequestSchema.infer

export const IconListSchema = type({
  depth: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  mimetype: 'string',
  url: 'string',
  width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'IconList' })

export type IconList = typeof IconListSchema.infer

export const LocaleSchema = type({ display_string: 'string' }).configure({ ref: 'Locale' })

export type Locale = typeof LocaleSchema.infer

export const TimezoneSchema = type({
  display_string: 'string',
  offset: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Timezone' })

export type Timezone = typeof TimezoneSchema.infer

export const DetailSchema = type({
  icon_list: type(IconListSchema).array(),
  locale: LocaleSchema,
  timezone: TimezoneSchema,
}).configure({ ref: 'Detail' })

export type Detail = typeof DetailSchema.infer

export const DeviceInfoSchema = type({
  '4k_blocked': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  capabilities: CapabilitiesSchema,
  cloud_device_id: 'string',
  factory_country_code: 'string',
  hotspot_bssid: 'string',
  local_authorization_token_hash: 'string',
  mac_address: 'string',
  manufacturer: 'string',
  model_name: 'string',
  product_name: 'string',
  public_key: 'string',
  ssdp_udn: 'string',
  uma_client_id: 'string',
  uptime: 'number',
  weave_device_id: 'string',
}).configure({ ref: 'DeviceInfo' })

export type DeviceInfo = typeof DeviceInfoSchema.infer

export const MultizoneSchema = type({
  audio_output_delay: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  audio_output_delay_hdmi: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  audio_output_delay_oem: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  aux_in_group: 'string',
  dynamic_groups: 'string[]',
  groups: 'string[]',
  multichannel_status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Multizone' })

export type Multizone = typeof MultizoneSchema.infer

export const NetSchema = type({
  ethernet_connected: 'boolean',
  ip_address: 'string',
  online: 'boolean',
}).configure({ ref: 'Net' })

export type Net = typeof NetSchema.infer

export const WindowSchema = type({
  days: type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  length_hours: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  start_hour: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Window' })

export type Window = typeof WindowSchema.infer

export const NightModeParamsSchema = type({
  device_override_do_not_disturb: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  do_not_disturb: 'boolean',
  enabled: 'boolean',
  led_brightness: 'number',
  volume: 'number',
  windows: type(WindowSchema).array(),
}).configure({ ref: 'NightModeParams' })

export type NightModeParams = typeof NightModeParamsSchema.infer

export const OpencastSchema = type({ pin_code: 'string' }).configure({ ref: 'Opencast' })

export type Opencast = typeof OpencastSchema.infer

export const OptInSchema = type({
  audio_hdr: 'boolean',
  audio_surround_mode: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  autoplay_on_signal: 'boolean',
  cloud_ipc: 'boolean',
  hdmi_prefer_50hz: 'boolean',
  hdmi_prefer_high_fps: 'boolean',
  managed_mode: 'boolean',
  opencast: 'boolean',
  preview_channel: 'boolean',
  remote_ducking: 'boolean',
  stats: 'boolean',
  ui_flipped: 'boolean',
  wpa3_support_enabled: 'boolean',
}).configure({ ref: 'OptIn' })

export type OptIn = typeof OptInSchema.infer

export const ProxySchema = type({ mode: 'string' }).configure({ ref: 'Proxy' })

export type Proxy = typeof ProxySchema.infer

export const SettingsSchema = type({
  closed_caption: type({}),
  control_notifications: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  country_code: 'string',
  locale: 'string',
  network_standby: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  system_sound_effects: 'boolean',
  time_format: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  timezone: 'string',
  wake_on_cast: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Settings' })

export type Settings = typeof SettingsSchema.infer

export const StatsSchema = type({
  num_check_connectivity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  num_connect_wifi: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  num_connected_wifi_not_saved: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  num_initial_eureka_info: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  num_obtain_ip: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Stats' })

export type Stats = typeof StatsSchema.infer

export const SetupSchema = type({
  qr_ssid_suffix: 'string',
  setup_state: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ssid_suffix: 'string',
  stats: StatsSchema,
  tos_accepted: 'boolean',
}).configure({ ref: 'Setup' })

export type Setup = typeof SetupSchema.infer

export const SignSchema = type({
  certificate: 'string',
  intermediate_certs: 'string[]',
  nonce: 'string',
  signed_data: 'string',
}).configure({ ref: 'Sign' })

export type Sign = typeof SignSchema.infer

export const HighShelfSchema = type({
  frequency: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  gain_db: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  quality: 'number',
}).configure({ ref: 'HighShelf' })

export type HighShelf = typeof HighShelfSchema.infer

export const LowShelfSchema = type({
  frequency: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  gain_db: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  quality: 'number',
}).configure({ ref: 'LowShelf' })

export type LowShelf = typeof LowShelfSchema.infer

export const UserEqSchema = type({
  high_shelf: HighShelfSchema,
  low_shelf: LowShelfSchema,
  max_peaking_eqs: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  peaking_eqs: 'string[]',
}).configure({ ref: 'UserEq' })

export type UserEq = typeof UserEqSchema.infer

export const WifiSchema = type({
  bssid: 'string',
  has_changes: 'boolean',
  noise_level: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  signal_level: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ssid: 'string',
  wpa_configured: 'boolean',
  wpa_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  wpa_state: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Wifi' })

export type Wifi = typeof WifiSchema.infer

export const Example1Schema = type({
  aogh: AoghSchema,
  audio: AudioSchema,
  build_info: BuildInfoSchema,
  detail: DetailSchema,
  device_info: DeviceInfoSchema,
  multizone: MultizoneSchema,
  name: 'string',
  net: NetSchema,
  night_mode_params: NightModeParamsSchema,
  opencast: OpencastSchema,
  opt_in: OptInSchema,
  proxy: ProxySchema,
  settings: SettingsSchema,
  setup: SetupSchema,
  sign: SignSchema,
  user_eq: UserEqSchema,
  version: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  wifi: WifiSchema,
}).configure({ ref: 'Example1' })

export type Example1 = typeof Example1Schema.infer

export const Example11Schema = type({
  app_device_id: 'string',
  certificate: 'string',
  signed_data: 'string',
}).configure({ ref: 'Example11' })

export type Example11 = typeof Example11Schema.infer

export const RemoteSinkSchema = type({
  bond_date: 'number',
  device_class: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  device_type: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_connect_date: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  mac_address: 'string',
  name: 'string',
  rssi: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  service_uuids: 'string[]',
}).configure({ ref: 'RemoteSink' })

export type RemoteSink = typeof RemoteSinkSchema.infer

export const Example110Schema = type({
  audio_mode: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  connected_devices: type(ConnectedDeviceSchema).array(),
  connecting_devices: 'string[]',
  discovery_enabled: 'boolean',
  remote_sink: RemoteSinkSchema,
  scanning_enabled: 'boolean',
}).configure({ ref: 'Example110' })

export type Example110 = typeof Example110Schema.infer

export const Example111Schema = type({
  bond_date: 'number',
  device_class: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  device_type: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  last_connect_date: 'number',
  mac_address: 'string',
  name: 'string',
  rssi: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  service_uuids: 'string[]',
}).configure({ ref: 'Example111' })

export type Example111 = typeof Example111Schema.infer

export const Example112Schema = type({
  device_class: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  device_type: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  expected_profiles: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  mac_address: 'string',
  name: 'string',
  rssi: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Example112' })

export type Example112 = typeof Example112Schema.infer

export const Example113Schema = type({
  ssid: 'string',
  wpa_auth: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  wpa_cipher: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  wpa_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Example113' })

export type Example113 = typeof Example113Schema.infer

export const Example114Schema = type({
  bssid: 'string',
  signal_level: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ssid: 'string',
  wpa_auth: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  wpa_cipher: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  wpa_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Example114' })

export type Example114 = typeof Example114Schema.infer

export const Example12Schema = type({ token: 'string' }).configure({ ref: 'Example12' })

export type Example12 = typeof Example12Schema.infer

export const Example13Schema = type({
  can_enroll: 'boolean',
  enrollment_state: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  error_code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ready: 'boolean',
  retryable: 'boolean',
}).configure({ ref: 'Example13' })

export type Example13 = typeof Example13Schema.infer

export const Example14Schema = type({
  display_string: 'string',
  offset: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  timezone: 'string',
}).configure({ ref: 'Example14' })

export type Example14 = typeof Example14Schema.infer

export const Example15Schema = type({ display_string: 'string', locale: 'string' }).configure({
  ref: 'Example15',
})

export type Example15 = typeof Example15Schema.infer

export const Example16Schema = type({
  bytes_received: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  response_code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  time_for_data_fetch: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  time_for_http_response: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Example16' })

export type Example16 = typeof Example16Schema.infer

export const Window2Schema = type({
  days: type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  length_hours: 'number',
  start_hour: 'number',
}).configure({ ref: 'Window2' })

export type Window2 = typeof Window2Schema.infer

export const Example17Schema = type({
  do_not_disturb: 'boolean',
  enabled: 'boolean',
  led_brightness: 'number',
  volume: 'number',
  windows: type(Window2Schema).array(),
}).configure({ ref: 'Example17' })

export type Example17 = typeof Example17Schema.infer

export const TimerSchema = type({
  fire_time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  id: 'string',
  original_duration: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Timer' })

export type Timer = typeof TimerSchema.infer

export const Example18Schema = type({
  alarm: type(AlarmSchema).array(),
  timer: type(TimerSchema).array(),
}).configure({ ref: 'Example18' })

export type Example18 = typeof Example18Schema.infer

export const Example19Schema = type({ success: 'boolean' }).configure({ ref: 'Example19' })

export type Example19 = typeof Example19Schema.infer

export const ForgetWiFiNetworkRequestSchema = type({
  wpa_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ForgetWi-FiNetworkRequest' })

export type ForgetWiFiNetworkRequest = typeof ForgetWiFiNetworkRequestSchema.infer

export const ForgetpaireddeviceRequestSchema = type({
  bond: 'boolean',
  mac_address: 'string',
}).configure({ ref: 'ForgetpaireddeviceRequest' })

export type ForgetpaireddeviceRequest = typeof ForgetpaireddeviceRequestSchema.infer

export const GetcurrentstateSchema = type({ notifications_enabled: 'boolean' }).configure({
  ref: 'Getcurrentstate',
})

export type Getcurrentstate = typeof GetcurrentstateSchema.infer

export const GetcurrentvaluesSchema = type({
  endpoint_enabled: 'boolean',
  hotword_enabled: 'boolean',
}).configure({ ref: 'Getcurrentvalues' })

export type Getcurrentvalues = typeof GetcurrentvaluesSchema.infer

export const GetvolumeSchema = type({ volume: 'number' }).configure({ ref: 'Getvolume' })

export type Getvolume = typeof GetvolumeSchema.infer

export const HighShelf1Schema = type({
  gain_db: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'HighShelf1' })

export type HighShelf1 = typeof HighShelf1Schema.infer

export const LowShelf1Schema = type({
  gain_db: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'LowShelf1' })

export type LowShelf1 = typeof LowShelf1Schema.infer

export const NightModesettingsRequestSchema = type({
  demo_to_user: 'boolean',
  do_not_disturb: 'boolean',
  enabled: 'boolean',
  led_brightness: 'number',
  volume: 'number',
  windows: type(WindowSchema).array(),
}).configure({ ref: 'NightModesettingsRequest' })

export type NightModesettingsRequest = typeof NightModesettingsRequestSchema.infer

export const OptIn1Schema = type({
  opencast: 'boolean',
  preview_channel: 'boolean',
  remote_ducking: 'boolean',
  stats: 'boolean',
}).configure({ ref: 'OptIn1' })

export type OptIn1 = typeof OptIn1Schema.infer

export const PairwithSpeakerRequestSchema = type({
  connect: 'boolean',
  mac_address: 'string',
  profile: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PairwithSpeakerRequest' })

export type PairwithSpeakerRequest = typeof PairwithSpeakerRequestSchema.infer

export const RebootandFactoryResetRequestSchema = type({ params: 'string' }).configure({
  ref: 'RebootandFactoryResetRequest',
})

export type RebootandFactoryResetRequest = typeof RebootandFactoryResetRequestSchema.infer

export const ScanfordevicesRequestSchema = type({
  clear_results: 'boolean',
  enable: 'boolean',
  timeout: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ScanfordevicesRequest' })

export type ScanfordevicesRequest = typeof ScanfordevicesRequestSchema.infer

export const SetEqualizerValuesRequestSchema = type({
  high_shelf: HighShelf1Schema,
  low_shelf: LowShelf1Schema,
}).configure({ ref: 'SetEqualizerValuesRequest' })

export type SetEqualizerValuesRequest = typeof SetEqualizerValuesRequestSchema.infer

export const Settings1Schema = type({
  control_notifications: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Settings1' })

export type Settings1 = typeof Settings1Schema.infer

export const SetEurekaInfoRequestSchema = type({
  name: 'string',
  opt_in: OptIn1Schema,
  settings: Settings1Schema,
}).configure({ ref: 'SetEurekaInfoRequest' })

export type SetEurekaInfoRequest = typeof SetEurekaInfoRequestSchema.infer

export const TestInternetDownloadSpeedRequestSchema = type({ url: 'string' }).configure({
  ref: 'TestInternetDownloadSpeedRequest',
})

export type TestInternetDownloadSpeedRequest = typeof TestInternetDownloadSpeedRequestSchema.infer

export const CastLocalAuthorizationTokenSecurityScheme = {
  description:
    'Local authorization token. For more details, check the [Authentication section](#section/Google-Home-Local-API/Authentication).',
  in: 'header',
  name: 'cast-local-authorization-token',
  type: 'apiKey',
  'x-testValue': '',
}
