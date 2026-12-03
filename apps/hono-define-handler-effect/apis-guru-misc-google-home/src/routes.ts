import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AccessibilityRequestSchema = Schema.Struct({
  endpoint_enabled: Schema.Boolean,
  hotword_enabled: Schema.Boolean,
}).annotate({ jsonSchemaExamples: [{ endpoint_enabled: false, hotword_enabled: false }] })

export type AccessibilityRequest = Schema.Schema.Type<typeof AccessibilityRequestSchema>

export const DatePatternSchema = Schema.Struct({
  day: Schema.Number.check(Schema.isInt32()),
  month: Schema.Number.check(Schema.isInt32()),
  year: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ day: 15, month: 1, year: 2018 }] })

export type DatePattern = Schema.Schema.Type<typeof DatePatternSchema>

export const TimePatternSchema = Schema.Struct({
  hour: Schema.Number.check(Schema.isInt32()),
  minute: Schema.Number.check(Schema.isInt32()),
  second: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ hour: 6, minute: 50, second: 0 }] })

export type TimePattern = Schema.Schema.Type<typeof TimePatternSchema>

export const AlarmSchema = Schema.Struct({
  date_pattern: DatePatternSchema,
  fire_time: Schema.Number,
  id: Schema.String,
  status: Schema.Number.check(Schema.isInt32()),
  time_pattern: TimePatternSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      date_pattern: { day: 15, month: 1, year: 2018 },
      fire_time: 1515995400000,
      id: 'alarm/xxx',
      status: 1,
      time_pattern: { hour: 6, minute: 50, second: 0 },
    },
  ],
})

export type Alarm = Schema.Schema.Type<typeof AlarmSchema>

export const AlarmVolumeRequestSchema = Schema.Struct({
  volume: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ volume: 1 }] })

export type AlarmVolumeRequest = Schema.Schema.Type<typeof AlarmVolumeRequestSchema>

export const AoghSchema = Schema.Struct({ aogh_api_version: Schema.String }).annotate({
  jsonSchemaExamples: [{ aogh_api_version: '2' }],
})

export type Aogh = Schema.Schema.Type<typeof AoghSchema>

export const AppDeviceIDRequestSchema = Schema.Struct({ app_id: Schema.String }).annotate({
  jsonSchemaExamples: [{ app_id: 'E8C28D3C' }],
})

export type AppDeviceIDRequest = Schema.Schema.Type<typeof AppDeviceIDRequestSchema>

export const AudioSchema = Schema.Struct({ digital: Schema.Boolean }).annotate({
  jsonSchemaExamples: [{ digital: false }],
})

export type Audio = Schema.Schema.Type<typeof AudioSchema>

export const BuildInfoSchema = Schema.Struct({
  build_type: Schema.Number.check(Schema.isInt32()),
  cast_build_revision: Schema.String,
  cast_control_version: Schema.Number.check(Schema.isInt32()),
  preview_channel_state: Schema.Number.check(Schema.isInt32()),
  release_track: Schema.String,
  system_build_number: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      build_type: 2,
      cast_build_revision: '1.46.195690',
      cast_control_version: 1,
      preview_channel_state: 4,
      release_track: 'preview-joining-stable-channel',
      system_build_number: '195690',
    },
  ],
})

export type BuildInfo = Schema.Schema.Type<typeof BuildInfoSchema>

export const CapabilitiesSchema = Schema.Struct({
  aogh_supported: Schema.Boolean,
  assistant_supported: Schema.Boolean,
  audio_hdr_supported: Schema.Boolean,
  audio_surround_mode_supported: Schema.Boolean,
  ble_supported: Schema.Boolean,
  bluetooth_audio_sink_supported: Schema.Boolean,
  bluetooth_audio_source_supported: Schema.Boolean,
  bluetooth_supported: Schema.Boolean,
  cloudcast_supported: Schema.Boolean,
  content_filters_supported: Schema.Boolean,
  display_supported: Schema.Boolean,
  fdr_supported: Schema.Boolean,
  hdmi_prefer_50hz_supported: Schema.Boolean,
  hdmi_prefer_high_fps_supported: Schema.Boolean,
  hotspot_supported: Schema.Boolean,
  https_setup_supported: Schema.Boolean,
  input_management_supported: Schema.Boolean,
  keep_hotspot_until_connected_supported: Schema.Boolean,
  multi_user_supported: Schema.Boolean,
  multichannel_group_supported: Schema.Boolean,
  multizone_supported: Schema.Boolean,
  night_mode_supported: Schema.Boolean,
  night_mode_supported_v2: Schema.Boolean,
  opencast_supported: Schema.Boolean,
  preview_channel_supported: Schema.Boolean,
  reboot_supported: Schema.Boolean,
  remote_ducking_supported: Schema.Boolean,
  separate_tts_volume_supported: Schema.Boolean,
  setup_supported: Schema.Boolean,
  sleep_mode_supported: Schema.Boolean,
  stats_supported: Schema.Boolean,
  system_sound_effects_supported: Schema.Boolean,
  user_eq_supported: Schema.Boolean,
  wifi_auto_save_supported: Schema.Boolean,
  wifi_regulatory_domain_locked: Schema.Boolean,
  wifi_supported: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    {
      aogh_supported: true,
      assistant_supported: true,
      audio_hdr_supported: false,
      audio_surround_mode_supported: false,
      ble_supported: true,
      bluetooth_audio_sink_supported: true,
      bluetooth_audio_source_supported: true,
      bluetooth_supported: true,
      cloudcast_supported: true,
      content_filters_supported: true,
      display_supported: false,
      fdr_supported: false,
      hdmi_prefer_50hz_supported: false,
      hdmi_prefer_high_fps_supported: false,
      hotspot_supported: true,
      https_setup_supported: true,
      input_management_supported: true,
      keep_hotspot_until_connected_supported: true,
      multi_user_supported: true,
      multichannel_group_supported: true,
      multizone_supported: true,
      night_mode_supported: true,
      night_mode_supported_v2: true,
      opencast_supported: false,
      preview_channel_supported: true,
      reboot_supported: true,
      remote_ducking_supported: true,
      separate_tts_volume_supported: true,
      setup_supported: true,
      sleep_mode_supported: true,
      stats_supported: true,
      system_sound_effects_supported: false,
      user_eq_supported: true,
      wifi_auto_save_supported: true,
      wifi_regulatory_domain_locked: true,
      wifi_supported: true,
    },
  ],
})

export type Capabilities = Schema.Schema.Type<typeof CapabilitiesSchema>

export const ChangeDiscoverabilityRequestSchema = Schema.Struct({
  enable_discovery: Schema.Boolean,
}).annotate({ jsonSchemaExamples: [{ enable_discovery: true }] })

export type ChangeDiscoverabilityRequest = Schema.Schema.Type<
  typeof ChangeDiscoverabilityRequestSchema
>

export const CheckReadyStatusRequestSchema = Schema.Struct({
  play_ready_message: Schema.Boolean,
  user_id: Schema.String,
}).annotate({ jsonSchemaExamples: [{ play_ready_message: true, user_id: 'xxxxx' }] })

export type CheckReadyStatusRequest = Schema.Schema.Type<typeof CheckReadyStatusRequestSchema>

export const DeviceSchema = Schema.Struct({
  bond_date: Schema.Number,
  device_class: Schema.Number.check(Schema.isInt32()),
  device_type: Schema.Number.check(Schema.isInt32()),
  last_connect_date: Schema.Number.check(Schema.isInt32()),
  mac_address: Schema.String,
  name: Schema.String,
  rssi: Schema.Number.check(Schema.isInt32()),
  service_uuids: Schema.Array(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      bond_date: 1529248165656.613,
      device_class: 2491396,
      device_type: 1,
      last_connect_date: 0,
      mac_address: 'xx:xx:xx:xx:xx:xx',
      name: 'PHILIPS BT64',
      rssi: -255,
      service_uuids: [
        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
      ],
    },
  ],
})

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const ConnectedDeviceSchema = Schema.Struct({
  device: DeviceSchema,
  enabled_profiles: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
      device: {
        bond_date: 1529248165656.613,
        device_class: 2491396,
        device_type: 1,
        last_connect_date: 0,
        mac_address: 'xx:xx:xx:xx:xx:xx',
        name: 'PHILIPS BT64',
        rssi: -255,
        service_uuids: [
          'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
          'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
          'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
          'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
          'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
          'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
        ],
      },
      enabled_profiles: 2,
    },
  ],
})

export type ConnectedDevice = Schema.Schema.Type<typeof ConnectedDeviceSchema>

export const ConnecttoWiFiNetworkRequestSchema = Schema.Struct({
  bssid: Schema.String,
  enc_passwd: Schema.String,
  signal_level: Schema.Number.check(Schema.isInt32()),
  ssid: Schema.String,
  wpa_auth: Schema.Number.check(Schema.isInt32()),
  wpa_cipher: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
      bssid: '5c:0a:xx:xx:xx:xx',
      enc_passwd: 'xxxxxfPY=',
      signal_level: -42,
      ssid: 'myotherssid',
      wpa_auth: 7,
      wpa_cipher: 4,
    },
  ],
})

export type ConnecttoWiFiNetworkRequest = Schema.Schema.Type<
  typeof ConnecttoWiFiNetworkRequestSchema
>

export const DeleteAlarmsandTimersRequestSchema = Schema.Struct({
  ids: Schema.Array(Schema.String),
}).annotate({ jsonSchemaExamples: [{ ids: ['timer/xxx', 'alarm/xxx'] }] })

export type DeleteAlarmsandTimersRequest = Schema.Schema.Type<
  typeof DeleteAlarmsandTimersRequestSchema
>

export const IconListSchema = Schema.Struct({
  depth: Schema.Number.check(Schema.isInt32()),
  height: Schema.Number.check(Schema.isInt32()),
  mimetype: Schema.String,
  url: Schema.String,
  width: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    { depth: 32, height: 55, mimetype: 'image/png', url: '/setup/icon.png', width: 98 },
  ],
})

export type IconList = Schema.Schema.Type<typeof IconListSchema>

export const LocaleSchema = Schema.Struct({ display_string: Schema.String }).annotate({
  jsonSchemaExamples: [{ display_string: 'English (United States)' }],
})

export type Locale = Schema.Schema.Type<typeof LocaleSchema>

export const TimezoneSchema = Schema.Struct({
  display_string: Schema.String,
  offset: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [{ display_string: 'India Standard Time (Kolkata)', offset: 330 }],
})

export type Timezone = Schema.Schema.Type<typeof TimezoneSchema>

export const DetailSchema = Schema.Struct({
  icon_list: Schema.Array(IconListSchema),
  locale: LocaleSchema,
  timezone: TimezoneSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      icon_list: [
        { depth: 32, height: 55, mimetype: 'image/png', url: '/setup/icon.png', width: 98 },
      ],
      locale: { display_string: 'English (United States)' },
      timezone: { display_string: 'India Standard Time (Kolkata)', offset: 330 },
    },
  ],
})

export type Detail = Schema.Schema.Type<typeof DetailSchema>

export const DeviceInfoSchema = Schema.Struct({
  '4k_blocked': Schema.Number.check(Schema.isInt32()),
  capabilities: CapabilitiesSchema,
  cloud_device_id: Schema.String,
  factory_country_code: Schema.String,
  hotspot_bssid: Schema.String,
  local_authorization_token_hash: Schema.String,
  mac_address: Schema.String,
  manufacturer: Schema.String,
  model_name: Schema.String,
  product_name: Schema.String,
  public_key: Schema.String,
  ssdp_udn: Schema.String,
  uma_client_id: Schema.String,
  uptime: Schema.Number,
  weave_device_id: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      '4k_blocked': 0,
      capabilities: {
        aogh_supported: true,
        assistant_supported: true,
        audio_hdr_supported: false,
        audio_surround_mode_supported: false,
        ble_supported: true,
        bluetooth_audio_sink_supported: true,
        bluetooth_audio_source_supported: true,
        bluetooth_supported: true,
        cloudcast_supported: true,
        content_filters_supported: true,
        display_supported: false,
        fdr_supported: false,
        hdmi_prefer_50hz_supported: false,
        hdmi_prefer_high_fps_supported: false,
        hotspot_supported: true,
        https_setup_supported: true,
        input_management_supported: true,
        keep_hotspot_until_connected_supported: true,
        multi_user_supported: true,
        multichannel_group_supported: true,
        multizone_supported: true,
        night_mode_supported: true,
        night_mode_supported_v2: true,
        opencast_supported: false,
        preview_channel_supported: true,
        reboot_supported: true,
        remote_ducking_supported: true,
        separate_tts_volume_supported: true,
        setup_supported: true,
        sleep_mode_supported: true,
        stats_supported: true,
        system_sound_effects_supported: false,
        user_eq_supported: true,
        wifi_auto_save_supported: true,
        wifi_regulatory_domain_locked: true,
        wifi_supported: true,
      },
      cloud_device_id: '003D...',
      factory_country_code: 'US',
      hotspot_bssid: 'FA:8F:CA:30:41:71',
      local_authorization_token_hash: 'hBt2...',
      mac_address: 'F4:F5:...',
      manufacturer: 'Google Inc.',
      model_name: 'Google Home',
      product_name: 'pineapple',
      public_key: 'MIIB...',
      ssdp_udn: 'baab...',
      uma_client_id: '8ce0...',
      uptime: 48509.169282,
      weave_device_id: '',
    },
  ],
})

export type DeviceInfo = Schema.Schema.Type<typeof DeviceInfoSchema>

export const MultizoneSchema = Schema.Struct({
  audio_output_delay: Schema.Number.check(Schema.isInt32()),
  audio_output_delay_hdmi: Schema.Number.check(Schema.isInt32()),
  audio_output_delay_oem: Schema.Number.check(Schema.isInt32()),
  aux_in_group: Schema.String,
  dynamic_groups: Schema.Array(Schema.String),
  groups: Schema.Array(Schema.String),
  multichannel_status: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
      audio_output_delay: 0,
      audio_output_delay_hdmi: 0,
      audio_output_delay_oem: 0,
      aux_in_group: '',
      dynamic_groups: [],
      groups: [],
      multichannel_status: 0,
    },
  ],
})

export type Multizone = Schema.Schema.Type<typeof MultizoneSchema>

export const NetSchema = Schema.Struct({
  ethernet_connected: Schema.Boolean,
  ip_address: Schema.String,
  online: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [{ ethernet_connected: false, ip_address: '192.168.0.18', online: true }],
})

export type Net = Schema.Schema.Type<typeof NetSchema>

export const WindowSchema = Schema.Struct({
  days: Schema.Array(Schema.Number.check(Schema.isInt32())),
  length_hours: Schema.Number.check(Schema.isInt32()),
  start_hour: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 6, start_hour: 23 }],
})

export type Window = Schema.Schema.Type<typeof WindowSchema>

export const NightModeParamsSchema = Schema.Struct({
  device_override_do_not_disturb: Schema.Number.check(Schema.isInt32()),
  do_not_disturb: Schema.Boolean,
  enabled: Schema.Boolean,
  led_brightness: Schema.Number,
  volume: Schema.Number,
  windows: Schema.Array(WindowSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      device_override_do_not_disturb: 0,
      do_not_disturb: true,
      enabled: true,
      led_brightness: 0.5799999833106995,
      volume: 0.5899999737739563,
      windows: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 6, start_hour: 23 }],
    },
  ],
})

export type NightModeParams = Schema.Schema.Type<typeof NightModeParamsSchema>

export const OpencastSchema = Schema.Struct({ pin_code: Schema.String }).annotate({
  jsonSchemaExamples: [{ pin_code: '' }],
})

export type Opencast = Schema.Schema.Type<typeof OpencastSchema>

export const OptInSchema = Schema.Struct({
  audio_hdr: Schema.Boolean,
  audio_surround_mode: Schema.Number.check(Schema.isInt32()),
  autoplay_on_signal: Schema.Boolean,
  cloud_ipc: Schema.Boolean,
  hdmi_prefer_50hz: Schema.Boolean,
  hdmi_prefer_high_fps: Schema.Boolean,
  managed_mode: Schema.Boolean,
  opencast: Schema.Boolean,
  preview_channel: Schema.Boolean,
  remote_ducking: Schema.Boolean,
  stats: Schema.Boolean,
  ui_flipped: Schema.Boolean,
  wpa3_support_enabled: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    {
      audio_hdr: false,
      audio_surround_mode: 0,
      autoplay_on_signal: true,
      cloud_ipc: true,
      hdmi_prefer_50hz: false,
      hdmi_prefer_high_fps: true,
      managed_mode: false,
      opencast: true,
      preview_channel: true,
      remote_ducking: true,
      stats: true,
      ui_flipped: false,
      wpa3_support_enabled: false,
    },
  ],
})

export type OptIn = Schema.Schema.Type<typeof OptInSchema>

export const ProxySchema = Schema.Struct({ mode: Schema.String }).annotate({
  jsonSchemaExamples: [{ mode: 'system' }],
})

export type Proxy = Schema.Schema.Type<typeof ProxySchema>

export const SettingsSchema = Schema.Struct({
  closed_caption: Schema.Struct({}),
  control_notifications: Schema.Number.check(Schema.isInt32()),
  country_code: Schema.String,
  locale: Schema.String,
  network_standby: Schema.Number.check(Schema.isInt32()),
  system_sound_effects: Schema.Boolean,
  time_format: Schema.Number.check(Schema.isInt32()),
  timezone: Schema.String,
  wake_on_cast: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
      closed_caption: {},
      control_notifications: 1,
      country_code: 'IN',
      locale: 'en-US',
      network_standby: 0,
      system_sound_effects: true,
      time_format: 1,
      timezone: 'Asia/Kolkata',
      wake_on_cast: 1,
    },
  ],
})

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const StatsSchema = Schema.Struct({
  num_check_connectivity: Schema.Number.check(Schema.isInt32()),
  num_connect_wifi: Schema.Number.check(Schema.isInt32()),
  num_connected_wifi_not_saved: Schema.Number.check(Schema.isInt32()),
  num_initial_eureka_info: Schema.Number.check(Schema.isInt32()),
  num_obtain_ip: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
      num_check_connectivity: 0,
      num_connect_wifi: 0,
      num_connected_wifi_not_saved: 0,
      num_initial_eureka_info: 0,
      num_obtain_ip: 0,
    },
  ],
})

export type Stats = Schema.Schema.Type<typeof StatsSchema>

export const SetupSchema = Schema.Struct({
  qr_ssid_suffix: Schema.String,
  setup_state: Schema.Number.check(Schema.isInt32()),
  ssid_suffix: Schema.String,
  stats: StatsSchema,
  tos_accepted: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    {
      qr_ssid_suffix: '',
      setup_state: 60,
      ssid_suffix: 'k',
      stats: {
        num_check_connectivity: 0,
        num_connect_wifi: 0,
        num_connected_wifi_not_saved: 0,
        num_initial_eureka_info: 0,
        num_obtain_ip: 0,
      },
      tos_accepted: true,
    },
  ],
})

export type Setup = Schema.Schema.Type<typeof SetupSchema>

export const SignSchema = Schema.Struct({
  certificate: Schema.String,
  intermediate_certs: Schema.Array(Schema.String),
  nonce: Schema.String,
  signed_data: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      certificate: '-----BEGIN CERTIFICATE-----\nMIID...Oeb0\n-----END CERTIFICATE-----\n',
      intermediate_certs: [
        '-----BEGIN CERTIFICATE-----\nMIID...O/bYS\n-----END CERTIFICATE-----\n',
      ],
      nonce: '1234512345',
      signed_data: 'Rr5Q...',
    },
  ],
})

export type Sign = Schema.Schema.Type<typeof SignSchema>

export const HighShelfSchema = Schema.Struct({
  frequency: Schema.Number.check(Schema.isInt32()),
  gain_db: Schema.Number.check(Schema.isInt32()),
  quality: Schema.Number,
}).annotate({ jsonSchemaExamples: [{ frequency: 4500, gain_db: 0, quality: 0.707 }] })

export type HighShelf = Schema.Schema.Type<typeof HighShelfSchema>

export const LowShelfSchema = Schema.Struct({
  frequency: Schema.Number.check(Schema.isInt32()),
  gain_db: Schema.Number.check(Schema.isInt32()),
  quality: Schema.Number,
}).annotate({ jsonSchemaExamples: [{ frequency: 150, gain_db: 0, quality: 0.707 }] })

export type LowShelf = Schema.Schema.Type<typeof LowShelfSchema>

export const UserEqSchema = Schema.Struct({
  high_shelf: HighShelfSchema,
  low_shelf: LowShelfSchema,
  max_peaking_eqs: Schema.Number.check(Schema.isInt32()),
  peaking_eqs: Schema.Array(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      high_shelf: { frequency: 4500, gain_db: 0, quality: 0.707 },
      low_shelf: { frequency: 150, gain_db: 0, quality: 0.707 },
      max_peaking_eqs: 0,
      peaking_eqs: [],
    },
  ],
})

export type UserEq = Schema.Schema.Type<typeof UserEqSchema>

export const WifiSchema = Schema.Struct({
  bssid: Schema.String,
  has_changes: Schema.Boolean,
  noise_level: Schema.Number.check(Schema.isInt32()),
  signal_level: Schema.Number.check(Schema.isInt32()),
  ssid: Schema.String,
  wpa_configured: Schema.Boolean,
  wpa_id: Schema.Number.check(Schema.isInt32()),
  wpa_state: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
      bssid: 'a0:ab:...',
      has_changes: false,
      noise_level: -90,
      signal_level: -50,
      ssid: 'Nucl...',
      wpa_configured: true,
      wpa_id: 1,
      wpa_state: 10,
    },
  ],
})

export type Wifi = Schema.Schema.Type<typeof WifiSchema>

export const Example1Schema = Schema.Struct({
  aogh: AoghSchema,
  audio: AudioSchema,
  build_info: BuildInfoSchema,
  detail: DetailSchema,
  device_info: DeviceInfoSchema,
  multizone: MultizoneSchema,
  name: Schema.String,
  net: NetSchema,
  night_mode_params: NightModeParamsSchema,
  opencast: OpencastSchema,
  opt_in: OptInSchema,
  proxy: ProxySchema,
  settings: SettingsSchema,
  setup: SetupSchema,
  sign: SignSchema,
  user_eq: UserEqSchema,
  version: Schema.Number.check(Schema.isInt32()),
  wifi: WifiSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      aogh: { aogh_api_version: '2' },
      audio: { digital: false },
      build_info: {
        build_type: 2,
        cast_build_revision: '1.46.195690',
        cast_control_version: 1,
        preview_channel_state: 4,
        release_track: 'preview-joining-stable-channel',
        system_build_number: '195690',
      },
      detail: {
        icon_list: [
          { depth: 32, height: 55, mimetype: 'image/png', url: '/setup/icon.png', width: 98 },
        ],
        locale: { display_string: 'English (United States)' },
        timezone: { display_string: 'India Standard Time (Kolkata)', offset: 330 },
      },
      device_info: {
        '4k_blocked': 0,
        capabilities: {
          aogh_supported: true,
          assistant_supported: true,
          audio_hdr_supported: false,
          audio_surround_mode_supported: false,
          ble_supported: true,
          bluetooth_audio_sink_supported: true,
          bluetooth_audio_source_supported: true,
          bluetooth_supported: true,
          cloudcast_supported: true,
          content_filters_supported: true,
          display_supported: false,
          fdr_supported: false,
          hdmi_prefer_50hz_supported: false,
          hdmi_prefer_high_fps_supported: false,
          hotspot_supported: true,
          https_setup_supported: true,
          input_management_supported: true,
          keep_hotspot_until_connected_supported: true,
          multi_user_supported: true,
          multichannel_group_supported: true,
          multizone_supported: true,
          night_mode_supported: true,
          night_mode_supported_v2: true,
          opencast_supported: false,
          preview_channel_supported: true,
          reboot_supported: true,
          remote_ducking_supported: true,
          separate_tts_volume_supported: true,
          setup_supported: true,
          sleep_mode_supported: true,
          stats_supported: true,
          system_sound_effects_supported: false,
          user_eq_supported: true,
          wifi_auto_save_supported: true,
          wifi_regulatory_domain_locked: true,
          wifi_supported: true,
        },
        cloud_device_id: '003D...',
        factory_country_code: 'US',
        hotspot_bssid: 'FA:8F:CA:30:41:71',
        local_authorization_token_hash: 'hBt2...',
        mac_address: 'F4:F5:...',
        manufacturer: 'Google Inc.',
        model_name: 'Google Home',
        product_name: 'pineapple',
        public_key: 'MIIB...',
        ssdp_udn: 'baab...',
        uma_client_id: '8ce0...',
        uptime: 48509.169282,
        weave_device_id: '',
      },
      multizone: {
        audio_output_delay: 0,
        audio_output_delay_hdmi: 0,
        audio_output_delay_oem: 0,
        aux_in_group: '',
        dynamic_groups: [],
        groups: [],
        multichannel_status: 0,
      },
      name: 'Bedroom Speaker',
      net: { ethernet_connected: false, ip_address: '192.168.0.18', online: true },
      night_mode_params: {
        device_override_do_not_disturb: 0,
        do_not_disturb: true,
        enabled: true,
        led_brightness: 0.5799999833106995,
        volume: 0.5899999737739563,
        windows: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 6, start_hour: 23 }],
      },
      opencast: { pin_code: '' },
      opt_in: {
        audio_hdr: false,
        audio_surround_mode: 0,
        autoplay_on_signal: true,
        cloud_ipc: true,
        hdmi_prefer_50hz: false,
        hdmi_prefer_high_fps: true,
        managed_mode: false,
        opencast: true,
        preview_channel: true,
        remote_ducking: true,
        stats: true,
        ui_flipped: false,
        wpa3_support_enabled: false,
      },
      proxy: { mode: 'system' },
      settings: {
        closed_caption: {},
        control_notifications: 1,
        country_code: 'IN',
        locale: 'en-US',
        network_standby: 0,
        system_sound_effects: true,
        time_format: 1,
        timezone: 'Asia/Kolkata',
        wake_on_cast: 1,
      },
      setup: {
        qr_ssid_suffix: '',
        setup_state: 60,
        ssid_suffix: 'k',
        stats: {
          num_check_connectivity: 0,
          num_connect_wifi: 0,
          num_connected_wifi_not_saved: 0,
          num_initial_eureka_info: 0,
          num_obtain_ip: 0,
        },
        tos_accepted: true,
      },
      sign: {
        certificate: '-----BEGIN CERTIFICATE-----\nMIID...Oeb0\n-----END CERTIFICATE-----\n',
        intermediate_certs: [
          '-----BEGIN CERTIFICATE-----\nMIID...O/bYS\n-----END CERTIFICATE-----\n',
        ],
        nonce: '1234512345',
        signed_data: 'Rr5Q...',
      },
      user_eq: {
        high_shelf: { frequency: 4500, gain_db: 0, quality: 0.707 },
        low_shelf: { frequency: 150, gain_db: 0, quality: 0.707 },
        max_peaking_eqs: 0,
        peaking_eqs: [],
      },
      version: 10,
      wifi: {
        bssid: 'a0:ab:...',
        has_changes: false,
        noise_level: -90,
        signal_level: -50,
        ssid: 'Nucl...',
        wpa_configured: true,
        wpa_id: 1,
        wpa_state: 10,
      },
    },
  ],
})

export type Example1 = Schema.Schema.Type<typeof Example1Schema>

export const Example11Schema = Schema.Struct({
  app_device_id: Schema.String,
  certificate: Schema.String,
  signed_data: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      app_device_id: '...',
      certificate: '-----BEGIN CERTIFICATE-----\nMIID...Oeb0\n-----END CERTIFICATE-----\n',
      signed_data: 'HAjp...',
    },
  ],
})

export type Example11 = Schema.Schema.Type<typeof Example11Schema>

export const RemoteSinkSchema = Schema.Struct({
  bond_date: Schema.Number,
  device_class: Schema.Number.check(Schema.isInt32()),
  device_type: Schema.Number.check(Schema.isInt32()),
  last_connect_date: Schema.Number.check(Schema.isInt32()),
  mac_address: Schema.String,
  name: Schema.String,
  rssi: Schema.Number.check(Schema.isInt32()),
  service_uuids: Schema.Array(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      bond_date: 1529248165656.613,
      device_class: 2491396,
      device_type: 1,
      last_connect_date: 0,
      mac_address: 'xx:xx:xx:xx:xx:xx',
      name: 'PHILIPS BT64',
      rssi: -255,
      service_uuids: [
        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
      ],
    },
  ],
})

export type RemoteSink = Schema.Schema.Type<typeof RemoteSinkSchema>

export const Example110Schema = Schema.Struct({
  audio_mode: Schema.Number.check(Schema.isInt32()),
  connected_devices: Schema.Array(ConnectedDeviceSchema),
  connecting_devices: Schema.Array(Schema.String),
  discovery_enabled: Schema.Boolean,
  remote_sink: RemoteSinkSchema,
  scanning_enabled: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    {
      audio_mode: 0,
      connected_devices: [
        {
          device: {
            bond_date: 1529248165656.613,
            device_class: 2491396,
            device_type: 1,
            last_connect_date: 0,
            mac_address: 'xx:xx:xx:xx:xx:xx',
            name: 'PHILIPS BT64',
            rssi: -255,
            service_uuids: [
              'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
              'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
              'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
              'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
              'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
              'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
            ],
          },
          enabled_profiles: 2,
        },
      ],
      connecting_devices: [],
      discovery_enabled: false,
      remote_sink: {
        bond_date: 1529248165656.613,
        device_class: 2491396,
        device_type: 1,
        last_connect_date: 0,
        mac_address: 'xx:xx:xx:xx:xx:xx',
        name: 'PHILIPS BT64',
        rssi: -255,
        service_uuids: [
          'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
          'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
          'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
          'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
          'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
          'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
        ],
      },
      scanning_enabled: false,
    },
  ],
})

export type Example110 = Schema.Schema.Type<typeof Example110Schema>

export const Example111Schema = Schema.Struct({
  bond_date: Schema.Number,
  device_class: Schema.Number.check(Schema.isInt32()),
  device_type: Schema.Number.check(Schema.isInt32()),
  last_connect_date: Schema.Number,
  mac_address: Schema.String,
  name: Schema.String,
  rssi: Schema.Number.check(Schema.isInt32()),
  service_uuids: Schema.Array(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      bond_date: 1503212407260.55,
      device_class: 5898764,
      device_type: 1,
      last_connect_date: 1514807829482.111,
      mac_address: 'xx:xx:xx:xx:xx:xx',
      name: 'Device Name',
      rssi: -255,
      service_uuids: [
        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
        'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
      ],
    },
  ],
})

export type Example111 = Schema.Schema.Type<typeof Example111Schema>

export const Example112Schema = Schema.Struct({
  device_class: Schema.Number.check(Schema.isInt32()),
  device_type: Schema.Number.check(Schema.isInt32()),
  expected_profiles: Schema.Number.check(Schema.isInt32()),
  mac_address: Schema.String,
  name: Schema.String,
  rssi: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
      device_class: 525372,
      device_type: 3,
      expected_profiles: 0,
      mac_address: 'xx:xx:xx:xx:xx:xx',
      name: 'KD-49X8200E',
      rssi: -90,
    },
  ],
})

export type Example112 = Schema.Schema.Type<typeof Example112Schema>

export const Example113Schema = Schema.Struct({
  ssid: Schema.String,
  wpa_auth: Schema.Number.check(Schema.isInt32()),
  wpa_cipher: Schema.Number.check(Schema.isInt32()),
  wpa_id: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ ssid: 'Wifi name', wpa_auth: 7, wpa_cipher: 4, wpa_id: 0 }] })

export type Example113 = Schema.Schema.Type<typeof Example113Schema>

export const Example114Schema = Schema.Struct({
  bssid: Schema.String,
  signal_level: Schema.Number.check(Schema.isInt32()),
  ssid: Schema.String,
  wpa_auth: Schema.Number.check(Schema.isInt32()),
  wpa_cipher: Schema.Number.check(Schema.isInt32()),
  wpa_id: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
      bssid: 'APBSSID1',
      signal_level: -20,
      ssid: 'APSSID1',
      wpa_auth: 7,
      wpa_cipher: 4,
      wpa_id: 0,
    },
  ],
})

export type Example114 = Schema.Schema.Type<typeof Example114Schema>

export const Example12Schema = Schema.Struct({ token: Schema.String }).annotate({
  jsonSchemaExamples: [{ token: 'ADtq...' }],
})

export type Example12 = Schema.Schema.Type<typeof Example12Schema>

export const Example13Schema = Schema.Struct({
  can_enroll: Schema.Boolean,
  enrollment_state: Schema.Number.check(Schema.isInt32()),
  error_code: Schema.Number.check(Schema.isInt32()),
  ready: Schema.Boolean,
  retryable: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    { can_enroll: true, enrollment_state: 0, error_code: 0, ready: false, retryable: true },
  ],
})

export type Example13 = Schema.Schema.Type<typeof Example13Schema>

export const Example14Schema = Schema.Struct({
  display_string: Schema.String,
  offset: Schema.Number.check(Schema.isInt32()),
  timezone: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { display_string: 'Samoa Standard Time (Midway)', offset: -660, timezone: 'Pacific/Midway' },
  ],
})

export type Example14 = Schema.Schema.Type<typeof Example14Schema>

export const Example15Schema = Schema.Struct({
  display_string: Schema.String,
  locale: Schema.String,
}).annotate({ jsonSchemaExamples: [{ display_string: 'Amharic - አማርኛ', locale: 'am' }] })

export type Example15 = Schema.Schema.Type<typeof Example15Schema>

export const Example16Schema = Schema.Struct({
  bytes_received: Schema.Number.check(Schema.isInt32()),
  response_code: Schema.Number.check(Schema.isInt32()),
  time_for_data_fetch: Schema.Number.check(Schema.isInt32()),
  time_for_http_response: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
      bytes_received: 31457280,
      response_code: 200,
      time_for_data_fetch: 4722,
      time_for_http_response: 316,
    },
  ],
})

export type Example16 = Schema.Schema.Type<typeof Example16Schema>

export const Window2Schema = Schema.Struct({
  days: Schema.Array(Schema.Number.check(Schema.isInt32())),
  length_hours: Schema.Number,
  start_hour: Schema.Number,
}).annotate({
  jsonSchemaExamples: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 8, start_hour: 22 }],
})

export type Window2 = Schema.Schema.Type<typeof Window2Schema>

export const Example17Schema = Schema.Struct({
  do_not_disturb: Schema.Boolean,
  enabled: Schema.Boolean,
  led_brightness: Schema.Number,
  volume: Schema.Number,
  windows: Schema.Array(Window2Schema),
}).annotate({
  jsonSchemaExamples: [
    {
      do_not_disturb: true,
      enabled: false,
      led_brightness: 0.44999998807907104,
      volume: 0.46000000834465027,
      windows: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 8, start_hour: 22 }],
    },
  ],
})

export type Example17 = Schema.Schema.Type<typeof Example17Schema>

export const TimerSchema = Schema.Struct({
  fire_time: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  id: Schema.String,
  original_duration: Schema.Number.check(Schema.isInt32()),
  status: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    { fire_time: 1516176765589, id: 'timer/xxx', original_duration: 20000, status: 1 },
  ],
})

export type Timer = Schema.Schema.Type<typeof TimerSchema>

export const Example18Schema = Schema.Struct({
  alarm: Schema.Array(AlarmSchema),
  timer: Schema.Array(TimerSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      alarm: [
        {
          date_pattern: { day: 15, month: 1, year: 2018 },
          fire_time: 1515995400000,
          id: 'alarm/xxx',
          status: 1,
          time_pattern: { hour: 6, minute: 50, second: 0 },
        },
      ],
      timer: [{ fire_time: 1516176765589, id: 'timer/xxx', original_duration: 20000, status: 1 }],
    },
  ],
})

export type Example18 = Schema.Schema.Type<typeof Example18Schema>

export const Example19Schema = Schema.Struct({ success: Schema.Boolean }).annotate({
  jsonSchemaExamples: [{ success: true }],
})

export type Example19 = Schema.Schema.Type<typeof Example19Schema>

export const ForgetWiFiNetworkRequestSchema = Schema.Struct({
  wpa_id: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ wpa_id: 0 }] })

export type ForgetWiFiNetworkRequest = Schema.Schema.Type<typeof ForgetWiFiNetworkRequestSchema>

export const ForgetpaireddeviceRequestSchema = Schema.Struct({
  bond: Schema.Boolean,
  mac_address: Schema.String,
}).annotate({ jsonSchemaExamples: [{ bond: false, mac_address: 'xx:xx:xx:xx:xx:xx' }] })

export type ForgetpaireddeviceRequest = Schema.Schema.Type<typeof ForgetpaireddeviceRequestSchema>

export const GetcurrentstateSchema = Schema.Struct({
  notifications_enabled: Schema.Boolean,
}).annotate({ jsonSchemaExamples: [{ notifications_enabled: true }] })

export type Getcurrentstate = Schema.Schema.Type<typeof GetcurrentstateSchema>

export const GetcurrentvaluesSchema = Schema.Struct({
  endpoint_enabled: Schema.Boolean,
  hotword_enabled: Schema.Boolean,
}).annotate({ jsonSchemaExamples: [{ endpoint_enabled: false, hotword_enabled: false }] })

export type Getcurrentvalues = Schema.Schema.Type<typeof GetcurrentvaluesSchema>

export const GetvolumeSchema = Schema.Struct({ volume: Schema.Number }).annotate({
  jsonSchemaExamples: [{ volume: 1 }],
})

export type Getvolume = Schema.Schema.Type<typeof GetvolumeSchema>

export const HighShelf1Schema = Schema.Struct({
  gain_db: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ gain_db: 0 }] })

export type HighShelf1 = Schema.Schema.Type<typeof HighShelf1Schema>

export const LowShelf1Schema = Schema.Struct({
  gain_db: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ gain_db: 0 }] })

export type LowShelf1 = Schema.Schema.Type<typeof LowShelf1Schema>

export const NightModesettingsRequestSchema = Schema.Struct({
  demo_to_user: Schema.Boolean,
  do_not_disturb: Schema.Boolean,
  enabled: Schema.Boolean,
  led_brightness: Schema.Number,
  volume: Schema.Number,
  windows: Schema.Array(WindowSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      demo_to_user: true,
      do_not_disturb: true,
      enabled: false,
      led_brightness: 0.44999998807907104,
      volume: 0.46000000834465027,
      windows: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 8, start_hour: 22 }],
    },
  ],
})

export type NightModesettingsRequest = Schema.Schema.Type<typeof NightModesettingsRequestSchema>

export const OptIn1Schema = Schema.Struct({
  opencast: Schema.Boolean,
  preview_channel: Schema.Boolean,
  remote_ducking: Schema.Boolean,
  stats: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    { opencast: true, preview_channel: true, remote_ducking: true, stats: true },
  ],
})

export type OptIn1 = Schema.Schema.Type<typeof OptIn1Schema>

export const PairwithSpeakerRequestSchema = Schema.Struct({
  connect: Schema.Boolean,
  mac_address: Schema.String,
  profile: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [{ connect: true, mac_address: '54:13:79:49:19:22', profile: 2 }],
})

export type PairwithSpeakerRequest = Schema.Schema.Type<typeof PairwithSpeakerRequestSchema>

export const RebootandFactoryResetRequestSchema = Schema.Struct({ params: Schema.String }).annotate(
  { jsonSchemaExamples: [{ params: 'now' }] },
)

export type RebootandFactoryResetRequest = Schema.Schema.Type<
  typeof RebootandFactoryResetRequestSchema
>

export const ScanfordevicesRequestSchema = Schema.Struct({
  clear_results: Schema.Boolean,
  enable: Schema.Boolean,
  timeout: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ clear_results: true, enable: true, timeout: 60 }] })

export type ScanfordevicesRequest = Schema.Schema.Type<typeof ScanfordevicesRequestSchema>

export const SetEqualizerValuesRequestSchema = Schema.Struct({
  high_shelf: HighShelf1Schema,
  low_shelf: LowShelf1Schema,
}).annotate({ jsonSchemaExamples: [{ high_shelf: { gain_db: 0 }, low_shelf: { gain_db: 0 } }] })

export type SetEqualizerValuesRequest = Schema.Schema.Type<typeof SetEqualizerValuesRequestSchema>

export const Settings1Schema = Schema.Struct({
  control_notifications: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ control_notifications: 2 }] })

export type Settings1 = Schema.Schema.Type<typeof Settings1Schema>

export const SetEurekaInfoRequestSchema = Schema.Struct({
  name: Schema.String,
  opt_in: OptIn1Schema,
  settings: Settings1Schema,
}).annotate({
  jsonSchemaExamples: [
    {
      name: 'Living Room',
      opt_in: { opencast: true, preview_channel: true, remote_ducking: true, stats: true },
      settings: { control_notifications: 2 },
    },
  ],
})

export type SetEurekaInfoRequest = Schema.Schema.Type<typeof SetEurekaInfoRequestSchema>

export const TestInternetDownloadSpeedRequestSchema = Schema.Struct({
  url: Schema.String,
}).annotate({
  jsonSchemaExamples: [{ url: 'https://storage.googleapis.com/reliability-speedtest/random.txt' }],
})

export type TestInternetDownloadSpeedRequest = Schema.Schema.Type<
  typeof TestInternetDownloadSpeedRequestSchema
>

export const CastLocalAuthorizationTokenSecurityScheme = {
  description:
    'Local authorization token. For more details, check the [Authentication section](#section/Google-Home-Local-API/Authentication).',
  in: 'header',
  name: 'cast-local-authorization-token',
  type: 'apiKey',
  'x-testValue': '',
}

export const getNOTICEHtmlGzHandler = defineHandler({})

export const postAssistantA11yModeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AccessibilityRequestSchema),
  response: Schema.toStandardSchemaV1(GetcurrentvaluesSchema),
})

export const getAssistantAlarmsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Example18Schema),
})

export const postAssistantAlarmsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteAlarmsandTimersRequestSchema),
  response: Schema.toStandardSchemaV1(Example19Schema),
})

export const postAssistantAlarmsVolumeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AlarmVolumeRequestSchema),
  response: Schema.toStandardSchemaV1(GetvolumeSchema),
})

export const postAssistantCheckReadyStatusHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CheckReadyStatusRequestSchema),
  response: Schema.toStandardSchemaV1(Example13Schema),
})

export const postAssistantNotificationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetcurrentstateSchema),
})

export const postAssistantSetNightModeParamsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NightModesettingsRequestSchema),
  response: Schema.toStandardSchemaV1(Example17Schema),
})

export const postBluetoothBondHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ForgetpaireddeviceRequestSchema),
})

export const postBluetoothConnectHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PairwithSpeakerRequestSchema),
})

export const postBluetoothDiscoveryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChangeDiscoverabilityRequestSchema),
})

export const getBluetoothGetBondedHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Example111Schema)),
})

export const postBluetoothScanHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ScanfordevicesRequestSchema),
})

export const getBluetoothScanResultsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Example112Schema)),
})

export const getBluetoothStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Example110Schema),
})

export const getConfiguredNetworksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Example113Schema)),
})

export const postConnectWifiHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnecttoWiFiNetworkRequestSchema),
})

export const getEurekaInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      params: Schema.String.annotate({
        jsonSchemaExamples: [
          'version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh',
        ],
      }),
      options: Schema.String.annotate({ jsonSchemaExamples: ['detail,sign'] }),
      nonce: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [1234512345] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Example1Schema),
})

export const postForgetWifiHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ForgetWiFiNetworkRequestSchema),
})

export const postGetAppDeviceIdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppDeviceIDRequestSchema),
  response: Schema.toStandardSchemaV1(Example11Schema),
})

export const getIconPngHandler = defineHandler({})

export const getOfferHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Example12Schema),
})

export const postRebootHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RebootandFactoryResetRequestSchema),
})

export const getScanResultsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Example114Schema)),
})

export const postScanWifiHandler = defineHandler({})

export const postSetEurekaInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SetEurekaInfoRequestSchema),
})

export const getSupportedLocalesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Example15Schema)),
})

export const getSupportedTimezonesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Example14Schema)),
})

export const postTestInternetDownloadSpeedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TestInternetDownloadSpeedRequestSchema),
  response: Schema.toStandardSchemaV1(Example16Schema),
})

export const postUserEqSetEqualizerHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SetEqualizerValuesRequestSchema),
})
