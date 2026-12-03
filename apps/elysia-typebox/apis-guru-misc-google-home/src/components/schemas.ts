import { t } from 'elysia'

export const AccessibilityRequestSchema = t.Object(
  { endpoint_enabled: t.Boolean(), hotword_enabled: t.Boolean() },
  { example: { endpoint_enabled: false, hotword_enabled: false }, title: 'AccessibilityRequest' },
)

export const DatePatternSchema = t.Object(
  {
    day: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    month: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    year: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { example: { day: 15, month: 1, year: 2018 }, title: 'DatePattern' },
)

export const TimePatternSchema = t.Object(
  {
    hour: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    minute: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    second: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { example: { hour: 6, minute: 50, second: 0 }, title: 'TimePattern' },
)

export const AlarmSchema = t.Object(
  {
    date_pattern: DatePatternSchema,
    fire_time: t.Number(),
    id: t.String(),
    status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    time_pattern: TimePatternSchema,
  },
  {
    example: {
      date_pattern: { day: 15, month: 1, year: 2018 },
      fire_time: 1515995400000,
      id: 'alarm/xxx',
      status: 1,
      time_pattern: { hour: 6, minute: 50, second: 0 },
    },
    title: 'Alarm',
  },
)

export const AlarmVolumeRequestSchema = t.Object(
  { volume: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }) },
  { example: { volume: 1 }, title: 'AlarmVolumeRequest' },
)

export const AoghSchema = t.Object(
  { aogh_api_version: t.String() },
  { example: { aogh_api_version: '2' }, title: 'Aogh' },
)

export const AppDeviceIDRequestSchema = t.Object(
  { app_id: t.String() },
  { example: { app_id: 'E8C28D3C' }, title: 'AppDeviceIDRequest' },
)

export const AudioSchema = t.Object(
  { digital: t.Boolean() },
  { example: { digital: false }, title: 'Audio' },
)

export const BuildInfoSchema = t.Object(
  {
    build_type: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    cast_build_revision: t.String(),
    cast_control_version: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    preview_channel_state: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    release_track: t.String(),
    system_build_number: t.String(),
  },
  {
    example: {
      build_type: 2,
      cast_build_revision: '1.46.195690',
      cast_control_version: 1,
      preview_channel_state: 4,
      release_track: 'preview-joining-stable-channel',
      system_build_number: '195690',
    },
    title: 'BuildInfo',
  },
)

export const CapabilitiesSchema = t.Object(
  {
    aogh_supported: t.Boolean(),
    assistant_supported: t.Boolean(),
    audio_hdr_supported: t.Boolean(),
    audio_surround_mode_supported: t.Boolean(),
    ble_supported: t.Boolean(),
    bluetooth_audio_sink_supported: t.Boolean(),
    bluetooth_audio_source_supported: t.Boolean(),
    bluetooth_supported: t.Boolean(),
    cloudcast_supported: t.Boolean(),
    content_filters_supported: t.Boolean(),
    display_supported: t.Boolean(),
    fdr_supported: t.Boolean(),
    hdmi_prefer_50hz_supported: t.Boolean(),
    hdmi_prefer_high_fps_supported: t.Boolean(),
    hotspot_supported: t.Boolean(),
    https_setup_supported: t.Boolean(),
    input_management_supported: t.Boolean(),
    keep_hotspot_until_connected_supported: t.Boolean(),
    multi_user_supported: t.Boolean(),
    multichannel_group_supported: t.Boolean(),
    multizone_supported: t.Boolean(),
    night_mode_supported: t.Boolean(),
    night_mode_supported_v2: t.Boolean(),
    opencast_supported: t.Boolean(),
    preview_channel_supported: t.Boolean(),
    reboot_supported: t.Boolean(),
    remote_ducking_supported: t.Boolean(),
    separate_tts_volume_supported: t.Boolean(),
    setup_supported: t.Boolean(),
    sleep_mode_supported: t.Boolean(),
    stats_supported: t.Boolean(),
    system_sound_effects_supported: t.Boolean(),
    user_eq_supported: t.Boolean(),
    wifi_auto_save_supported: t.Boolean(),
    wifi_regulatory_domain_locked: t.Boolean(),
    wifi_supported: t.Boolean(),
  },
  {
    example: {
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
    title: 'Capabilities',
  },
)

export const ChangeDiscoverabilityRequestSchema = t.Object(
  { enable_discovery: t.Boolean() },
  { example: { enable_discovery: true }, title: 'ChangeDiscoverabilityRequest' },
)

export const CheckReadyStatusRequestSchema = t.Object(
  { play_ready_message: t.Boolean(), user_id: t.String() },
  { example: { play_ready_message: true, user_id: 'xxxxx' }, title: 'CheckReadyStatusRequest' },
)

export const DeviceSchema = t.Object(
  {
    bond_date: t.Number(),
    device_class: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    device_type: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    last_connect_date: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    mac_address: t.String(),
    name: t.String(),
    rssi: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    service_uuids: t.Array(t.String()),
  },
  {
    example: {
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
    title: 'Device',
  },
)

export const ConnectedDeviceSchema = t.Object(
  {
    device: DeviceSchema,
    enabled_profiles: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'ConnectedDevice',
  },
)

export const ConnecttoWiFiNetworkRequestSchema = t.Object(
  {
    bssid: t.String(),
    enc_passwd: t.String(),
    signal_level: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ssid: t.String(),
    wpa_auth: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    wpa_cipher: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      bssid: '5c:0a:xx:xx:xx:xx',
      enc_passwd: 'xxxxxfPY=',
      signal_level: -42,
      ssid: 'myotherssid',
      wpa_auth: 7,
      wpa_cipher: 4,
    },
    title: 'ConnecttoWi-FiNetworkRequest',
  },
)

export const DeleteAlarmsandTimersRequestSchema = t.Object(
  { ids: t.Array(t.String()) },
  { example: { ids: ['timer/xxx', 'alarm/xxx'] }, title: 'DeleteAlarmsandTimersRequest' },
)

export const IconListSchema = t.Object(
  {
    depth: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    mimetype: t.String(),
    url: t.String(),
    width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: { depth: 32, height: 55, mimetype: 'image/png', url: '/setup/icon.png', width: 98 },
    title: 'IconList',
  },
)

export const LocaleSchema = t.Object(
  { display_string: t.String() },
  { example: { display_string: 'English (United States)' }, title: 'Locale' },
)

export const TimezoneSchema = t.Object(
  {
    display_string: t.String(),
    offset: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { example: { display_string: 'India Standard Time (Kolkata)', offset: 330 }, title: 'Timezone' },
)

export const DetailSchema = t.Object(
  { icon_list: t.Array(IconListSchema), locale: LocaleSchema, timezone: TimezoneSchema },
  {
    example: {
      icon_list: [
        { depth: 32, height: 55, mimetype: 'image/png', url: '/setup/icon.png', width: 98 },
      ],
      locale: { display_string: 'English (United States)' },
      timezone: { display_string: 'India Standard Time (Kolkata)', offset: 330 },
    },
    title: 'Detail',
  },
)

export const DeviceInfoSchema = t.Object(
  {
    '4k_blocked': t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    capabilities: CapabilitiesSchema,
    cloud_device_id: t.String(),
    factory_country_code: t.String(),
    hotspot_bssid: t.String(),
    local_authorization_token_hash: t.String(),
    mac_address: t.String(),
    manufacturer: t.String(),
    model_name: t.String(),
    product_name: t.String(),
    public_key: t.String(),
    ssdp_udn: t.String(),
    uma_client_id: t.String(),
    uptime: t.Number(),
    weave_device_id: t.String(),
  },
  {
    example: {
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
    title: 'DeviceInfo',
  },
)

export const MultizoneSchema = t.Object(
  {
    audio_output_delay: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    audio_output_delay_hdmi: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    audio_output_delay_oem: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    aux_in_group: t.String(),
    dynamic_groups: t.Array(t.String()),
    groups: t.Array(t.String()),
    multichannel_status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      audio_output_delay: 0,
      audio_output_delay_hdmi: 0,
      audio_output_delay_oem: 0,
      aux_in_group: '',
      dynamic_groups: [],
      groups: [],
      multichannel_status: 0,
    },
    title: 'Multizone',
  },
)

export const NetSchema = t.Object(
  { ethernet_connected: t.Boolean(), ip_address: t.String(), online: t.Boolean() },
  {
    example: { ethernet_connected: false, ip_address: '192.168.0.18', online: true },
    title: 'Net',
  },
)

export const WindowSchema = t.Object(
  {
    days: t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    length_hours: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    start_hour: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { example: { days: [0, 1, 2, 3, 4, 5, 6], length_hours: 6, start_hour: 23 }, title: 'Window' },
)

export const NightModeParamsSchema = t.Object(
  {
    device_override_do_not_disturb: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    do_not_disturb: t.Boolean(),
    enabled: t.Boolean(),
    led_brightness: t.Number(),
    volume: t.Number(),
    windows: t.Array(WindowSchema),
  },
  {
    example: {
      device_override_do_not_disturb: 0,
      do_not_disturb: true,
      enabled: true,
      led_brightness: 0.5799999833106995,
      volume: 0.5899999737739563,
      windows: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 6, start_hour: 23 }],
    },
    title: 'NightModeParams',
  },
)

export const OpencastSchema = t.Object(
  { pin_code: t.String() },
  { example: { pin_code: '' }, title: 'Opencast' },
)

export const OptInSchema = t.Object(
  {
    audio_hdr: t.Boolean(),
    audio_surround_mode: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    autoplay_on_signal: t.Boolean(),
    cloud_ipc: t.Boolean(),
    hdmi_prefer_50hz: t.Boolean(),
    hdmi_prefer_high_fps: t.Boolean(),
    managed_mode: t.Boolean(),
    opencast: t.Boolean(),
    preview_channel: t.Boolean(),
    remote_ducking: t.Boolean(),
    stats: t.Boolean(),
    ui_flipped: t.Boolean(),
    wpa3_support_enabled: t.Boolean(),
  },
  {
    example: {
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
    title: 'OptIn',
  },
)

export const ProxySchema = t.Object(
  { mode: t.String() },
  { example: { mode: 'system' }, title: 'Proxy' },
)

export const SettingsSchema = t.Object(
  {
    closed_caption: t.Object({}),
    control_notifications: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    country_code: t.String(),
    locale: t.String(),
    network_standby: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    system_sound_effects: t.Boolean(),
    time_format: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    timezone: t.String(),
    wake_on_cast: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'Settings',
  },
)

export const StatsSchema = t.Object(
  {
    num_check_connectivity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    num_connect_wifi: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    num_connected_wifi_not_saved: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    num_initial_eureka_info: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    num_obtain_ip: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      num_check_connectivity: 0,
      num_connect_wifi: 0,
      num_connected_wifi_not_saved: 0,
      num_initial_eureka_info: 0,
      num_obtain_ip: 0,
    },
    title: 'Stats',
  },
)

export const SetupSchema = t.Object(
  {
    qr_ssid_suffix: t.String(),
    setup_state: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ssid_suffix: t.String(),
    stats: StatsSchema,
    tos_accepted: t.Boolean(),
  },
  {
    example: {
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
    title: 'Setup',
  },
)

export const SignSchema = t.Object(
  {
    certificate: t.String(),
    intermediate_certs: t.Array(t.String()),
    nonce: t.String(),
    signed_data: t.String(),
  },
  {
    example: {
      certificate: '-----BEGIN CERTIFICATE-----\nMIID...Oeb0\n-----END CERTIFICATE-----\n',
      intermediate_certs: [
        '-----BEGIN CERTIFICATE-----\nMIID...O/bYS\n-----END CERTIFICATE-----\n',
      ],
      nonce: '1234512345',
      signed_data: 'Rr5Q...',
    },
    title: 'Sign',
  },
)

export const HighShelfSchema = t.Object(
  {
    frequency: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    gain_db: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    quality: t.Number(),
  },
  { example: { frequency: 4500, gain_db: 0, quality: 0.707 }, title: 'HighShelf' },
)

export const LowShelfSchema = t.Object(
  {
    frequency: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    gain_db: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    quality: t.Number(),
  },
  { example: { frequency: 150, gain_db: 0, quality: 0.707 }, title: 'LowShelf' },
)

export const UserEqSchema = t.Object(
  {
    high_shelf: HighShelfSchema,
    low_shelf: LowShelfSchema,
    max_peaking_eqs: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    peaking_eqs: t.Array(t.String()),
  },
  {
    example: {
      high_shelf: { frequency: 4500, gain_db: 0, quality: 0.707 },
      low_shelf: { frequency: 150, gain_db: 0, quality: 0.707 },
      max_peaking_eqs: 0,
      peaking_eqs: [],
    },
    title: 'UserEq',
  },
)

export const WifiSchema = t.Object(
  {
    bssid: t.String(),
    has_changes: t.Boolean(),
    noise_level: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    signal_level: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ssid: t.String(),
    wpa_configured: t.Boolean(),
    wpa_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    wpa_state: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      bssid: 'a0:ab:...',
      has_changes: false,
      noise_level: -90,
      signal_level: -50,
      ssid: 'Nucl...',
      wpa_configured: true,
      wpa_id: 1,
      wpa_state: 10,
    },
    title: 'Wifi',
  },
)

export const Example1Schema = t.Object(
  {
    aogh: AoghSchema,
    audio: AudioSchema,
    build_info: BuildInfoSchema,
    detail: DetailSchema,
    device_info: DeviceInfoSchema,
    multizone: MultizoneSchema,
    name: t.String(),
    net: NetSchema,
    night_mode_params: NightModeParamsSchema,
    opencast: OpencastSchema,
    opt_in: OptInSchema,
    proxy: ProxySchema,
    settings: SettingsSchema,
    setup: SetupSchema,
    sign: SignSchema,
    user_eq: UserEqSchema,
    version: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    wifi: WifiSchema,
  },
  {
    example: {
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
    title: 'Example1',
  },
)

export const Example11Schema = t.Object(
  { app_device_id: t.String(), certificate: t.String(), signed_data: t.String() },
  {
    example: {
      app_device_id: '...',
      certificate: '-----BEGIN CERTIFICATE-----\nMIID...Oeb0\n-----END CERTIFICATE-----\n',
      signed_data: 'HAjp...',
    },
    title: 'Example11',
  },
)

export const RemoteSinkSchema = t.Object(
  {
    bond_date: t.Number(),
    device_class: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    device_type: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    last_connect_date: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    mac_address: t.String(),
    name: t.String(),
    rssi: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    service_uuids: t.Array(t.String()),
  },
  {
    example: {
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
    title: 'RemoteSink',
  },
)

export const Example110Schema = t.Object(
  {
    audio_mode: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    connected_devices: t.Array(ConnectedDeviceSchema),
    connecting_devices: t.Array(t.String()),
    discovery_enabled: t.Boolean(),
    remote_sink: RemoteSinkSchema,
    scanning_enabled: t.Boolean(),
  },
  {
    example: {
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
    title: 'Example110',
  },
)

export const Example111Schema = t.Object(
  {
    bond_date: t.Number(),
    device_class: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    device_type: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    last_connect_date: t.Number(),
    mac_address: t.String(),
    name: t.String(),
    rssi: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    service_uuids: t.Array(t.String()),
  },
  {
    example: {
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
    title: 'Example111',
  },
)

export const Example112Schema = t.Object(
  {
    device_class: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    device_type: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    expected_profiles: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    mac_address: t.String(),
    name: t.String(),
    rssi: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      device_class: 525372,
      device_type: 3,
      expected_profiles: 0,
      mac_address: 'xx:xx:xx:xx:xx:xx',
      name: 'KD-49X8200E',
      rssi: -90,
    },
    title: 'Example112',
  },
)

export const Example113Schema = t.Object(
  {
    ssid: t.String(),
    wpa_auth: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    wpa_cipher: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    wpa_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { example: { ssid: 'Wifi name', wpa_auth: 7, wpa_cipher: 4, wpa_id: 0 }, title: 'Example113' },
)

export const Example114Schema = t.Object(
  {
    bssid: t.String(),
    signal_level: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ssid: t.String(),
    wpa_auth: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    wpa_cipher: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    wpa_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      bssid: 'APBSSID1',
      signal_level: -20,
      ssid: 'APSSID1',
      wpa_auth: 7,
      wpa_cipher: 4,
      wpa_id: 0,
    },
    title: 'Example114',
  },
)

export const Example12Schema = t.Object(
  { token: t.String() },
  { example: { token: 'ADtq...' }, title: 'Example12' },
)

export const Example13Schema = t.Object(
  {
    can_enroll: t.Boolean(),
    enrollment_state: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    error_code: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ready: t.Boolean(),
    retryable: t.Boolean(),
  },
  {
    example: {
      can_enroll: true,
      enrollment_state: 0,
      error_code: 0,
      ready: false,
      retryable: true,
    },
    title: 'Example13',
  },
)

export const Example14Schema = t.Object(
  {
    display_string: t.String(),
    offset: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    timezone: t.String(),
  },
  {
    example: {
      display_string: 'Samoa Standard Time (Midway)',
      offset: -660,
      timezone: 'Pacific/Midway',
    },
    title: 'Example14',
  },
)

export const Example15Schema = t.Object(
  { display_string: t.String(), locale: t.String() },
  { example: { display_string: 'Amharic - አማርኛ', locale: 'am' }, title: 'Example15' },
)

export const Example16Schema = t.Object(
  {
    bytes_received: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    response_code: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    time_for_data_fetch: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    time_for_http_response: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
  },
  {
    example: {
      bytes_received: 31457280,
      response_code: 200,
      time_for_data_fetch: 4722,
      time_for_http_response: 316,
    },
    title: 'Example16',
  },
)

export const Window2Schema = t.Object(
  {
    days: t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    length_hours: t.Number(),
    start_hour: t.Number(),
  },
  { example: { days: [0, 1, 2, 3, 4, 5, 6], length_hours: 8, start_hour: 22 }, title: 'Window2' },
)

export const Example17Schema = t.Object(
  {
    do_not_disturb: t.Boolean(),
    enabled: t.Boolean(),
    led_brightness: t.Number(),
    volume: t.Number(),
    windows: t.Array(Window2Schema),
  },
  {
    example: {
      do_not_disturb: true,
      enabled: false,
      led_brightness: 0.44999998807907104,
      volume: 0.46000000834465027,
      windows: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 8, start_hour: 22 }],
    },
    title: 'Example17',
  },
)

export const TimerSchema = t.Object(
  {
    fire_time: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    id: t.String(),
    original_duration: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: { fire_time: 1516176765589, id: 'timer/xxx', original_duration: 20000, status: 1 },
    title: 'Timer',
  },
)

export const Example18Schema = t.Object(
  { alarm: t.Array(AlarmSchema), timer: t.Array(TimerSchema) },
  {
    example: {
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
    title: 'Example18',
  },
)

export const Example19Schema = t.Object(
  { success: t.Boolean() },
  { example: { success: true }, title: 'Example19' },
)

export const ForgetWiFiNetworkRequestSchema = t.Object(
  { wpa_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }) },
  { example: { wpa_id: 0 }, title: 'ForgetWi-FiNetworkRequest' },
)

export const ForgetpaireddeviceRequestSchema = t.Object(
  { bond: t.Boolean(), mac_address: t.String() },
  {
    example: { bond: false, mac_address: 'xx:xx:xx:xx:xx:xx' },
    title: 'ForgetpaireddeviceRequest',
  },
)

export const GetcurrentstateSchema = t.Object(
  { notifications_enabled: t.Boolean() },
  { example: { notifications_enabled: true }, title: 'Getcurrentstate' },
)

export const GetcurrentvaluesSchema = t.Object(
  { endpoint_enabled: t.Boolean(), hotword_enabled: t.Boolean() },
  { example: { endpoint_enabled: false, hotword_enabled: false }, title: 'Getcurrentvalues' },
)

export const GetvolumeSchema = t.Object(
  { volume: t.Number() },
  { example: { volume: 1 }, title: 'Getvolume' },
)

export const HighShelf1Schema = t.Object(
  { gain_db: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }) },
  { example: { gain_db: 0 }, title: 'HighShelf1' },
)

export const LowShelf1Schema = t.Object(
  { gain_db: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }) },
  { example: { gain_db: 0 }, title: 'LowShelf1' },
)

export const NightModesettingsRequestSchema = t.Object(
  {
    demo_to_user: t.Boolean(),
    do_not_disturb: t.Boolean(),
    enabled: t.Boolean(),
    led_brightness: t.Number(),
    volume: t.Number(),
    windows: t.Array(WindowSchema),
  },
  {
    example: {
      demo_to_user: true,
      do_not_disturb: true,
      enabled: false,
      led_brightness: 0.44999998807907104,
      volume: 0.46000000834465027,
      windows: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 8, start_hour: 22 }],
    },
    title: 'NightModesettingsRequest',
  },
)

export const OptIn1Schema = t.Object(
  {
    opencast: t.Boolean(),
    preview_channel: t.Boolean(),
    remote_ducking: t.Boolean(),
    stats: t.Boolean(),
  },
  {
    example: { opencast: true, preview_channel: true, remote_ducking: true, stats: true },
    title: 'OptIn1',
  },
)

export const PairwithSpeakerRequestSchema = t.Object(
  {
    connect: t.Boolean(),
    mac_address: t.String(),
    profile: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: { connect: true, mac_address: '54:13:79:49:19:22', profile: 2 },
    title: 'PairwithSpeakerRequest',
  },
)

export const RebootandFactoryResetRequestSchema = t.Object(
  { params: t.String() },
  { example: { params: 'now' }, title: 'RebootandFactoryResetRequest' },
)

export const ScanfordevicesRequestSchema = t.Object(
  {
    clear_results: t.Boolean(),
    enable: t.Boolean(),
    timeout: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { example: { clear_results: true, enable: true, timeout: 60 }, title: 'ScanfordevicesRequest' },
)

export const SetEqualizerValuesRequestSchema = t.Object(
  { high_shelf: HighShelf1Schema, low_shelf: LowShelf1Schema },
  {
    example: { high_shelf: { gain_db: 0 }, low_shelf: { gain_db: 0 } },
    title: 'SetEqualizerValuesRequest',
  },
)

export const Settings1Schema = t.Object(
  {
    control_notifications: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
  },
  { example: { control_notifications: 2 }, title: 'Settings1' },
)

export const SetEurekaInfoRequestSchema = t.Object(
  { name: t.String(), opt_in: OptIn1Schema, settings: Settings1Schema },
  {
    example: {
      name: 'Living Room',
      opt_in: { opencast: true, preview_channel: true, remote_ducking: true, stats: true },
      settings: { control_notifications: 2 },
    },
    title: 'SetEurekaInfoRequest',
  },
)

export const TestInternetDownloadSpeedRequestSchema = t.Object(
  { url: t.String() },
  {
    example: { url: 'https://storage.googleapis.com/reliability-speedtest/random.txt' },
    title: 'TestInternetDownloadSpeedRequest',
  },
)
