import { Type, type Static } from 'typebox'

export const AccessibilityRequestSchema = Type.Object(
  { endpoint_enabled: Type.Boolean(), hotword_enabled: Type.Boolean() },
  { ref: 'AccessibilityRequest', examples: [{ endpoint_enabled: false, hotword_enabled: false }] },
)

export type AccessibilityRequest = Static<typeof AccessibilityRequestSchema>

export const DatePatternSchema = Type.Object(
  { day: Type.Integer(), month: Type.Integer(), year: Type.Integer() },
  { ref: 'DatePattern', examples: [{ day: 15, month: 1, year: 2018 }] },
)

export type DatePattern = Static<typeof DatePatternSchema>

export const TimePatternSchema = Type.Object(
  { hour: Type.Integer(), minute: Type.Integer(), second: Type.Integer() },
  { ref: 'TimePattern', examples: [{ hour: 6, minute: 50, second: 0 }] },
)

export type TimePattern = Static<typeof TimePatternSchema>

export const AlarmSchema = Type.Object(
  {
    date_pattern: DatePatternSchema,
    fire_time: Type.Number(),
    id: Type.String(),
    status: Type.Integer(),
    time_pattern: TimePatternSchema,
  },
  {
    ref: 'Alarm',
    examples: [
      {
        date_pattern: { day: 15, month: 1, year: 2018 },
        fire_time: 1515995400000,
        id: 'alarm/xxx',
        status: 1,
        time_pattern: { hour: 6, minute: 50, second: 0 },
      },
    ],
  },
)

export type Alarm = Static<typeof AlarmSchema>

export const AlarmVolumeRequestSchema = Type.Object(
  { volume: Type.Integer() },
  { ref: 'AlarmVolumeRequest', examples: [{ volume: 1 }] },
)

export type AlarmVolumeRequest = Static<typeof AlarmVolumeRequestSchema>

export const AoghSchema = Type.Object(
  { aogh_api_version: Type.String() },
  { ref: 'Aogh', examples: [{ aogh_api_version: '2' }] },
)

export type Aogh = Static<typeof AoghSchema>

export const AppDeviceIDRequestSchema = Type.Object(
  { app_id: Type.String() },
  { ref: 'AppDeviceIDRequest', examples: [{ app_id: 'E8C28D3C' }] },
)

export type AppDeviceIDRequest = Static<typeof AppDeviceIDRequestSchema>

export const AudioSchema = Type.Object(
  { digital: Type.Boolean() },
  { ref: 'Audio', examples: [{ digital: false }] },
)

export type Audio = Static<typeof AudioSchema>

export const BuildInfoSchema = Type.Object(
  {
    build_type: Type.Integer(),
    cast_build_revision: Type.String(),
    cast_control_version: Type.Integer(),
    preview_channel_state: Type.Integer(),
    release_track: Type.String(),
    system_build_number: Type.String(),
  },
  {
    ref: 'BuildInfo',
    examples: [
      {
        build_type: 2,
        cast_build_revision: '1.46.195690',
        cast_control_version: 1,
        preview_channel_state: 4,
        release_track: 'preview-joining-stable-channel',
        system_build_number: '195690',
      },
    ],
  },
)

export type BuildInfo = Static<typeof BuildInfoSchema>

export const CapabilitiesSchema = Type.Object(
  {
    aogh_supported: Type.Boolean(),
    assistant_supported: Type.Boolean(),
    audio_hdr_supported: Type.Boolean(),
    audio_surround_mode_supported: Type.Boolean(),
    ble_supported: Type.Boolean(),
    bluetooth_audio_sink_supported: Type.Boolean(),
    bluetooth_audio_source_supported: Type.Boolean(),
    bluetooth_supported: Type.Boolean(),
    cloudcast_supported: Type.Boolean(),
    content_filters_supported: Type.Boolean(),
    display_supported: Type.Boolean(),
    fdr_supported: Type.Boolean(),
    hdmi_prefer_50hz_supported: Type.Boolean(),
    hdmi_prefer_high_fps_supported: Type.Boolean(),
    hotspot_supported: Type.Boolean(),
    https_setup_supported: Type.Boolean(),
    input_management_supported: Type.Boolean(),
    keep_hotspot_until_connected_supported: Type.Boolean(),
    multi_user_supported: Type.Boolean(),
    multichannel_group_supported: Type.Boolean(),
    multizone_supported: Type.Boolean(),
    night_mode_supported: Type.Boolean(),
    night_mode_supported_v2: Type.Boolean(),
    opencast_supported: Type.Boolean(),
    preview_channel_supported: Type.Boolean(),
    reboot_supported: Type.Boolean(),
    remote_ducking_supported: Type.Boolean(),
    separate_tts_volume_supported: Type.Boolean(),
    setup_supported: Type.Boolean(),
    sleep_mode_supported: Type.Boolean(),
    stats_supported: Type.Boolean(),
    system_sound_effects_supported: Type.Boolean(),
    user_eq_supported: Type.Boolean(),
    wifi_auto_save_supported: Type.Boolean(),
    wifi_regulatory_domain_locked: Type.Boolean(),
    wifi_supported: Type.Boolean(),
  },
  {
    ref: 'Capabilities',
    examples: [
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
  },
)

export type Capabilities = Static<typeof CapabilitiesSchema>

export const ChangeDiscoverabilityRequestSchema = Type.Object(
  { enable_discovery: Type.Boolean() },
  { ref: 'ChangeDiscoverabilityRequest', examples: [{ enable_discovery: true }] },
)

export type ChangeDiscoverabilityRequest = Static<typeof ChangeDiscoverabilityRequestSchema>

export const CheckReadyStatusRequestSchema = Type.Object(
  { play_ready_message: Type.Boolean(), user_id: Type.String() },
  { ref: 'CheckReadyStatusRequest', examples: [{ play_ready_message: true, user_id: 'xxxxx' }] },
)

export type CheckReadyStatusRequest = Static<typeof CheckReadyStatusRequestSchema>

export const DeviceSchema = Type.Object(
  {
    bond_date: Type.Number(),
    device_class: Type.Integer(),
    device_type: Type.Integer(),
    last_connect_date: Type.Integer(),
    mac_address: Type.String(),
    name: Type.String(),
    rssi: Type.Integer(),
    service_uuids: Type.Array(Type.String()),
  },
  {
    ref: 'Device',
    examples: [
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
  },
)

export type Device = Static<typeof DeviceSchema>

export const ConnectedDeviceSchema = Type.Object(
  { device: DeviceSchema, enabled_profiles: Type.Integer() },
  {
    ref: 'ConnectedDevice',
    examples: [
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
  },
)

export type ConnectedDevice = Static<typeof ConnectedDeviceSchema>

export const ConnecttoWiFiNetworkRequestSchema = Type.Object(
  {
    bssid: Type.String(),
    enc_passwd: Type.String(),
    signal_level: Type.Integer(),
    ssid: Type.String(),
    wpa_auth: Type.Integer(),
    wpa_cipher: Type.Integer(),
  },
  {
    ref: 'ConnecttoWi-FiNetworkRequest',
    examples: [
      {
        bssid: '5c:0a:xx:xx:xx:xx',
        enc_passwd: 'xxxxxfPY=',
        signal_level: -42,
        ssid: 'myotherssid',
        wpa_auth: 7,
        wpa_cipher: 4,
      },
    ],
  },
)

export type ConnecttoWiFiNetworkRequest = Static<typeof ConnecttoWiFiNetworkRequestSchema>

export const DeleteAlarmsandTimersRequestSchema = Type.Object(
  { ids: Type.Array(Type.String()) },
  { ref: 'DeleteAlarmsandTimersRequest', examples: [{ ids: ['timer/xxx', 'alarm/xxx'] }] },
)

export type DeleteAlarmsandTimersRequest = Static<typeof DeleteAlarmsandTimersRequestSchema>

export const IconListSchema = Type.Object(
  {
    depth: Type.Integer(),
    height: Type.Integer(),
    mimetype: Type.String(),
    url: Type.String(),
    width: Type.Integer(),
  },
  {
    ref: 'IconList',
    examples: [{ depth: 32, height: 55, mimetype: 'image/png', url: '/setup/icon.png', width: 98 }],
  },
)

export type IconList = Static<typeof IconListSchema>

export const LocaleSchema = Type.Object(
  { display_string: Type.String() },
  { ref: 'Locale', examples: [{ display_string: 'English (United States)' }] },
)

export type Locale = Static<typeof LocaleSchema>

export const TimezoneSchema = Type.Object(
  { display_string: Type.String(), offset: Type.Integer() },
  { ref: 'Timezone', examples: [{ display_string: 'India Standard Time (Kolkata)', offset: 330 }] },
)

export type Timezone = Static<typeof TimezoneSchema>

export const DetailSchema = Type.Object(
  { icon_list: Type.Array(IconListSchema), locale: LocaleSchema, timezone: TimezoneSchema },
  {
    ref: 'Detail',
    examples: [
      {
        icon_list: [
          { depth: 32, height: 55, mimetype: 'image/png', url: '/setup/icon.png', width: 98 },
        ],
        locale: { display_string: 'English (United States)' },
        timezone: { display_string: 'India Standard Time (Kolkata)', offset: 330 },
      },
    ],
  },
)

export type Detail = Static<typeof DetailSchema>

export const DeviceInfoSchema = Type.Object(
  {
    '4k_blocked': Type.Integer(),
    capabilities: CapabilitiesSchema,
    cloud_device_id: Type.String(),
    factory_country_code: Type.String(),
    hotspot_bssid: Type.String(),
    local_authorization_token_hash: Type.String(),
    mac_address: Type.String(),
    manufacturer: Type.String(),
    model_name: Type.String(),
    product_name: Type.String(),
    public_key: Type.String(),
    ssdp_udn: Type.String(),
    uma_client_id: Type.String(),
    uptime: Type.Number(),
    weave_device_id: Type.String(),
  },
  {
    ref: 'DeviceInfo',
    examples: [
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
  },
)

export type DeviceInfo = Static<typeof DeviceInfoSchema>

export const MultizoneSchema = Type.Object(
  {
    audio_output_delay: Type.Integer(),
    audio_output_delay_hdmi: Type.Integer(),
    audio_output_delay_oem: Type.Integer(),
    aux_in_group: Type.String(),
    dynamic_groups: Type.Array(Type.String()),
    groups: Type.Array(Type.String()),
    multichannel_status: Type.Integer(),
  },
  {
    ref: 'Multizone',
    examples: [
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
  },
)

export type Multizone = Static<typeof MultizoneSchema>

export const NetSchema = Type.Object(
  { ethernet_connected: Type.Boolean(), ip_address: Type.String(), online: Type.Boolean() },
  {
    ref: 'Net',
    examples: [{ ethernet_connected: false, ip_address: '192.168.0.18', online: true }],
  },
)

export type Net = Static<typeof NetSchema>

export const WindowSchema = Type.Object(
  { days: Type.Array(Type.Integer()), length_hours: Type.Integer(), start_hour: Type.Integer() },
  { ref: 'Window', examples: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 6, start_hour: 23 }] },
)

export type Window = Static<typeof WindowSchema>

export const NightModeParamsSchema = Type.Object(
  {
    device_override_do_not_disturb: Type.Integer(),
    do_not_disturb: Type.Boolean(),
    enabled: Type.Boolean(),
    led_brightness: Type.Number(),
    volume: Type.Number(),
    windows: Type.Array(WindowSchema),
  },
  {
    ref: 'NightModeParams',
    examples: [
      {
        device_override_do_not_disturb: 0,
        do_not_disturb: true,
        enabled: true,
        led_brightness: 0.5799999833106995,
        volume: 0.5899999737739563,
        windows: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 6, start_hour: 23 }],
      },
    ],
  },
)

export type NightModeParams = Static<typeof NightModeParamsSchema>

export const OpencastSchema = Type.Object(
  { pin_code: Type.String() },
  { ref: 'Opencast', examples: [{ pin_code: '' }] },
)

export type Opencast = Static<typeof OpencastSchema>

export const OptInSchema = Type.Object(
  {
    audio_hdr: Type.Boolean(),
    audio_surround_mode: Type.Integer(),
    autoplay_on_signal: Type.Boolean(),
    cloud_ipc: Type.Boolean(),
    hdmi_prefer_50hz: Type.Boolean(),
    hdmi_prefer_high_fps: Type.Boolean(),
    managed_mode: Type.Boolean(),
    opencast: Type.Boolean(),
    preview_channel: Type.Boolean(),
    remote_ducking: Type.Boolean(),
    stats: Type.Boolean(),
    ui_flipped: Type.Boolean(),
    wpa3_support_enabled: Type.Boolean(),
  },
  {
    ref: 'OptIn',
    examples: [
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
  },
)

export type OptIn = Static<typeof OptInSchema>

export const ProxySchema = Type.Object(
  { mode: Type.String() },
  { ref: 'Proxy', examples: [{ mode: 'system' }] },
)

export type Proxy = Static<typeof ProxySchema>

export const SettingsSchema = Type.Object(
  {
    closed_caption: Type.Object({}),
    control_notifications: Type.Integer(),
    country_code: Type.String(),
    locale: Type.String(),
    network_standby: Type.Integer(),
    system_sound_effects: Type.Boolean(),
    time_format: Type.Integer(),
    timezone: Type.String(),
    wake_on_cast: Type.Integer(),
  },
  {
    ref: 'Settings',
    examples: [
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
  },
)

export type Settings = Static<typeof SettingsSchema>

export const StatsSchema = Type.Object(
  {
    num_check_connectivity: Type.Integer(),
    num_connect_wifi: Type.Integer(),
    num_connected_wifi_not_saved: Type.Integer(),
    num_initial_eureka_info: Type.Integer(),
    num_obtain_ip: Type.Integer(),
  },
  {
    ref: 'Stats',
    examples: [
      {
        num_check_connectivity: 0,
        num_connect_wifi: 0,
        num_connected_wifi_not_saved: 0,
        num_initial_eureka_info: 0,
        num_obtain_ip: 0,
      },
    ],
  },
)

export type Stats = Static<typeof StatsSchema>

export const SetupSchema = Type.Object(
  {
    qr_ssid_suffix: Type.String(),
    setup_state: Type.Integer(),
    ssid_suffix: Type.String(),
    stats: StatsSchema,
    tos_accepted: Type.Boolean(),
  },
  {
    ref: 'Setup',
    examples: [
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
  },
)

export type Setup = Static<typeof SetupSchema>

export const SignSchema = Type.Object(
  {
    certificate: Type.String(),
    intermediate_certs: Type.Array(Type.String()),
    nonce: Type.String(),
    signed_data: Type.String(),
  },
  {
    ref: 'Sign',
    examples: [
      {
        certificate: '-----BEGIN CERTIFICATE-----\nMIID...Oeb0\n-----END CERTIFICATE-----\n',
        intermediate_certs: [
          '-----BEGIN CERTIFICATE-----\nMIID...O/bYS\n-----END CERTIFICATE-----\n',
        ],
        nonce: '1234512345',
        signed_data: 'Rr5Q...',
      },
    ],
  },
)

export type Sign = Static<typeof SignSchema>

export const HighShelfSchema = Type.Object(
  { frequency: Type.Integer(), gain_db: Type.Integer(), quality: Type.Number() },
  { ref: 'HighShelf', examples: [{ frequency: 4500, gain_db: 0, quality: 0.707 }] },
)

export type HighShelf = Static<typeof HighShelfSchema>

export const LowShelfSchema = Type.Object(
  { frequency: Type.Integer(), gain_db: Type.Integer(), quality: Type.Number() },
  { ref: 'LowShelf', examples: [{ frequency: 150, gain_db: 0, quality: 0.707 }] },
)

export type LowShelf = Static<typeof LowShelfSchema>

export const UserEqSchema = Type.Object(
  {
    high_shelf: HighShelfSchema,
    low_shelf: LowShelfSchema,
    max_peaking_eqs: Type.Integer(),
    peaking_eqs: Type.Array(Type.String()),
  },
  {
    ref: 'UserEq',
    examples: [
      {
        high_shelf: { frequency: 4500, gain_db: 0, quality: 0.707 },
        low_shelf: { frequency: 150, gain_db: 0, quality: 0.707 },
        max_peaking_eqs: 0,
        peaking_eqs: [],
      },
    ],
  },
)

export type UserEq = Static<typeof UserEqSchema>

export const WifiSchema = Type.Object(
  {
    bssid: Type.String(),
    has_changes: Type.Boolean(),
    noise_level: Type.Integer(),
    signal_level: Type.Integer(),
    ssid: Type.String(),
    wpa_configured: Type.Boolean(),
    wpa_id: Type.Integer(),
    wpa_state: Type.Integer(),
  },
  {
    ref: 'Wifi',
    examples: [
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
  },
)

export type Wifi = Static<typeof WifiSchema>

export const Example1Schema = Type.Object(
  {
    aogh: AoghSchema,
    audio: AudioSchema,
    build_info: BuildInfoSchema,
    detail: DetailSchema,
    device_info: DeviceInfoSchema,
    multizone: MultizoneSchema,
    name: Type.String(),
    net: NetSchema,
    night_mode_params: NightModeParamsSchema,
    opencast: OpencastSchema,
    opt_in: OptInSchema,
    proxy: ProxySchema,
    settings: SettingsSchema,
    setup: SetupSchema,
    sign: SignSchema,
    user_eq: UserEqSchema,
    version: Type.Integer(),
    wifi: WifiSchema,
  },
  {
    ref: 'Example1',
    examples: [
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
  },
)

export type Example1 = Static<typeof Example1Schema>

export const Example11Schema = Type.Object(
  { app_device_id: Type.String(), certificate: Type.String(), signed_data: Type.String() },
  {
    ref: 'Example11',
    examples: [
      {
        app_device_id: '...',
        certificate: '-----BEGIN CERTIFICATE-----\nMIID...Oeb0\n-----END CERTIFICATE-----\n',
        signed_data: 'HAjp...',
      },
    ],
  },
)

export type Example11 = Static<typeof Example11Schema>

export const RemoteSinkSchema = Type.Object(
  {
    bond_date: Type.Number(),
    device_class: Type.Integer(),
    device_type: Type.Integer(),
    last_connect_date: Type.Integer(),
    mac_address: Type.String(),
    name: Type.String(),
    rssi: Type.Integer(),
    service_uuids: Type.Array(Type.String()),
  },
  {
    ref: 'RemoteSink',
    examples: [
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
  },
)

export type RemoteSink = Static<typeof RemoteSinkSchema>

export const Example110Schema = Type.Object(
  {
    audio_mode: Type.Integer(),
    connected_devices: Type.Array(ConnectedDeviceSchema),
    connecting_devices: Type.Array(Type.String()),
    discovery_enabled: Type.Boolean(),
    remote_sink: RemoteSinkSchema,
    scanning_enabled: Type.Boolean(),
  },
  {
    ref: 'Example110',
    examples: [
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
  },
)

export type Example110 = Static<typeof Example110Schema>

export const Example111Schema = Type.Object(
  {
    bond_date: Type.Number(),
    device_class: Type.Integer(),
    device_type: Type.Integer(),
    last_connect_date: Type.Number(),
    mac_address: Type.String(),
    name: Type.String(),
    rssi: Type.Integer(),
    service_uuids: Type.Array(Type.String()),
  },
  {
    ref: 'Example111',
    examples: [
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
  },
)

export type Example111 = Static<typeof Example111Schema>

export const Example112Schema = Type.Object(
  {
    device_class: Type.Integer(),
    device_type: Type.Integer(),
    expected_profiles: Type.Integer(),
    mac_address: Type.String(),
    name: Type.String(),
    rssi: Type.Integer(),
  },
  {
    ref: 'Example112',
    examples: [
      {
        device_class: 525372,
        device_type: 3,
        expected_profiles: 0,
        mac_address: 'xx:xx:xx:xx:xx:xx',
        name: 'KD-49X8200E',
        rssi: -90,
      },
    ],
  },
)

export type Example112 = Static<typeof Example112Schema>

export const Example113Schema = Type.Object(
  {
    ssid: Type.String(),
    wpa_auth: Type.Integer(),
    wpa_cipher: Type.Integer(),
    wpa_id: Type.Integer(),
  },
  { ref: 'Example113', examples: [{ ssid: 'Wifi name', wpa_auth: 7, wpa_cipher: 4, wpa_id: 0 }] },
)

export type Example113 = Static<typeof Example113Schema>

export const Example114Schema = Type.Object(
  {
    bssid: Type.String(),
    signal_level: Type.Integer(),
    ssid: Type.String(),
    wpa_auth: Type.Integer(),
    wpa_cipher: Type.Integer(),
    wpa_id: Type.Integer(),
  },
  {
    ref: 'Example114',
    examples: [
      {
        bssid: 'APBSSID1',
        signal_level: -20,
        ssid: 'APSSID1',
        wpa_auth: 7,
        wpa_cipher: 4,
        wpa_id: 0,
      },
    ],
  },
)

export type Example114 = Static<typeof Example114Schema>

export const Example12Schema = Type.Object(
  { token: Type.String() },
  { ref: 'Example12', examples: [{ token: 'ADtq...' }] },
)

export type Example12 = Static<typeof Example12Schema>

export const Example13Schema = Type.Object(
  {
    can_enroll: Type.Boolean(),
    enrollment_state: Type.Integer(),
    error_code: Type.Integer(),
    ready: Type.Boolean(),
    retryable: Type.Boolean(),
  },
  {
    ref: 'Example13',
    examples: [
      { can_enroll: true, enrollment_state: 0, error_code: 0, ready: false, retryable: true },
    ],
  },
)

export type Example13 = Static<typeof Example13Schema>

export const Example14Schema = Type.Object(
  { display_string: Type.String(), offset: Type.Integer(), timezone: Type.String() },
  {
    ref: 'Example14',
    examples: [
      { display_string: 'Samoa Standard Time (Midway)', offset: -660, timezone: 'Pacific/Midway' },
    ],
  },
)

export type Example14 = Static<typeof Example14Schema>

export const Example15Schema = Type.Object(
  { display_string: Type.String(), locale: Type.String() },
  { ref: 'Example15', examples: [{ display_string: 'Amharic - አማርኛ', locale: 'am' }] },
)

export type Example15 = Static<typeof Example15Schema>

export const Example16Schema = Type.Object(
  {
    bytes_received: Type.Integer(),
    response_code: Type.Integer(),
    time_for_data_fetch: Type.Integer(),
    time_for_http_response: Type.Integer(),
  },
  {
    ref: 'Example16',
    examples: [
      {
        bytes_received: 31457280,
        response_code: 200,
        time_for_data_fetch: 4722,
        time_for_http_response: 316,
      },
    ],
  },
)

export type Example16 = Static<typeof Example16Schema>

export const Window2Schema = Type.Object(
  { days: Type.Array(Type.Integer()), length_hours: Type.Number(), start_hour: Type.Number() },
  { ref: 'Window2', examples: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 8, start_hour: 22 }] },
)

export type Window2 = Static<typeof Window2Schema>

export const Example17Schema = Type.Object(
  {
    do_not_disturb: Type.Boolean(),
    enabled: Type.Boolean(),
    led_brightness: Type.Number(),
    volume: Type.Number(),
    windows: Type.Array(Window2Schema),
  },
  {
    ref: 'Example17',
    examples: [
      {
        do_not_disturb: true,
        enabled: false,
        led_brightness: 0.44999998807907104,
        volume: 0.46000000834465027,
        windows: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 8, start_hour: 22 }],
      },
    ],
  },
)

export type Example17 = Static<typeof Example17Schema>

export const TimerSchema = Type.Object(
  {
    fire_time: Type.Integer(),
    id: Type.String(),
    original_duration: Type.Integer(),
    status: Type.Integer(),
  },
  {
    ref: 'Timer',
    examples: [{ fire_time: 1516176765589, id: 'timer/xxx', original_duration: 20000, status: 1 }],
  },
)

export type Timer = Static<typeof TimerSchema>

export const Example18Schema = Type.Object(
  { alarm: Type.Array(AlarmSchema), timer: Type.Array(TimerSchema) },
  {
    ref: 'Example18',
    examples: [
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
  },
)

export type Example18 = Static<typeof Example18Schema>

export const Example19Schema = Type.Object(
  { success: Type.Boolean() },
  { ref: 'Example19', examples: [{ success: true }] },
)

export type Example19 = Static<typeof Example19Schema>

export const ForgetWiFiNetworkRequestSchema = Type.Object(
  { wpa_id: Type.Integer() },
  { ref: 'ForgetWi-FiNetworkRequest', examples: [{ wpa_id: 0 }] },
)

export type ForgetWiFiNetworkRequest = Static<typeof ForgetWiFiNetworkRequestSchema>

export const ForgetpaireddeviceRequestSchema = Type.Object(
  { bond: Type.Boolean(), mac_address: Type.String() },
  {
    ref: 'ForgetpaireddeviceRequest',
    examples: [{ bond: false, mac_address: 'xx:xx:xx:xx:xx:xx' }],
  },
)

export type ForgetpaireddeviceRequest = Static<typeof ForgetpaireddeviceRequestSchema>

export const GetcurrentstateSchema = Type.Object(
  { notifications_enabled: Type.Boolean() },
  { ref: 'Getcurrentstate', examples: [{ notifications_enabled: true }] },
)

export type Getcurrentstate = Static<typeof GetcurrentstateSchema>

export const GetcurrentvaluesSchema = Type.Object(
  { endpoint_enabled: Type.Boolean(), hotword_enabled: Type.Boolean() },
  { ref: 'Getcurrentvalues', examples: [{ endpoint_enabled: false, hotword_enabled: false }] },
)

export type Getcurrentvalues = Static<typeof GetcurrentvaluesSchema>

export const GetvolumeSchema = Type.Object(
  { volume: Type.Number() },
  { ref: 'Getvolume', examples: [{ volume: 1 }] },
)

export type Getvolume = Static<typeof GetvolumeSchema>

export const HighShelf1Schema = Type.Object(
  { gain_db: Type.Integer() },
  { ref: 'HighShelf1', examples: [{ gain_db: 0 }] },
)

export type HighShelf1 = Static<typeof HighShelf1Schema>

export const LowShelf1Schema = Type.Object(
  { gain_db: Type.Integer() },
  { ref: 'LowShelf1', examples: [{ gain_db: 0 }] },
)

export type LowShelf1 = Static<typeof LowShelf1Schema>

export const NightModesettingsRequestSchema = Type.Object(
  {
    demo_to_user: Type.Boolean(),
    do_not_disturb: Type.Boolean(),
    enabled: Type.Boolean(),
    led_brightness: Type.Number(),
    volume: Type.Number(),
    windows: Type.Array(WindowSchema),
  },
  {
    ref: 'NightModesettingsRequest',
    examples: [
      {
        demo_to_user: true,
        do_not_disturb: true,
        enabled: false,
        led_brightness: 0.44999998807907104,
        volume: 0.46000000834465027,
        windows: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 8, start_hour: 22 }],
      },
    ],
  },
)

export type NightModesettingsRequest = Static<typeof NightModesettingsRequestSchema>

export const OptIn1Schema = Type.Object(
  {
    opencast: Type.Boolean(),
    preview_channel: Type.Boolean(),
    remote_ducking: Type.Boolean(),
    stats: Type.Boolean(),
  },
  {
    ref: 'OptIn1',
    examples: [{ opencast: true, preview_channel: true, remote_ducking: true, stats: true }],
  },
)

export type OptIn1 = Static<typeof OptIn1Schema>

export const PairwithSpeakerRequestSchema = Type.Object(
  { connect: Type.Boolean(), mac_address: Type.String(), profile: Type.Integer() },
  {
    ref: 'PairwithSpeakerRequest',
    examples: [{ connect: true, mac_address: '54:13:79:49:19:22', profile: 2 }],
  },
)

export type PairwithSpeakerRequest = Static<typeof PairwithSpeakerRequestSchema>

export const RebootandFactoryResetRequestSchema = Type.Object(
  { params: Type.String() },
  { ref: 'RebootandFactoryResetRequest', examples: [{ params: 'now' }] },
)

export type RebootandFactoryResetRequest = Static<typeof RebootandFactoryResetRequestSchema>

export const ScanfordevicesRequestSchema = Type.Object(
  { clear_results: Type.Boolean(), enable: Type.Boolean(), timeout: Type.Integer() },
  { ref: 'ScanfordevicesRequest', examples: [{ clear_results: true, enable: true, timeout: 60 }] },
)

export type ScanfordevicesRequest = Static<typeof ScanfordevicesRequestSchema>

export const SetEqualizerValuesRequestSchema = Type.Object(
  { high_shelf: HighShelf1Schema, low_shelf: LowShelf1Schema },
  {
    ref: 'SetEqualizerValuesRequest',
    examples: [{ high_shelf: { gain_db: 0 }, low_shelf: { gain_db: 0 } }],
  },
)

export type SetEqualizerValuesRequest = Static<typeof SetEqualizerValuesRequestSchema>

export const Settings1Schema = Type.Object(
  { control_notifications: Type.Integer() },
  { ref: 'Settings1', examples: [{ control_notifications: 2 }] },
)

export type Settings1 = Static<typeof Settings1Schema>

export const SetEurekaInfoRequestSchema = Type.Object(
  { name: Type.String(), opt_in: OptIn1Schema, settings: Settings1Schema },
  {
    ref: 'SetEurekaInfoRequest',
    examples: [
      {
        name: 'Living Room',
        opt_in: { opencast: true, preview_channel: true, remote_ducking: true, stats: true },
        settings: { control_notifications: 2 },
      },
    ],
  },
)

export type SetEurekaInfoRequest = Static<typeof SetEurekaInfoRequestSchema>

export const TestInternetDownloadSpeedRequestSchema = Type.Object(
  { url: Type.String() },
  {
    ref: 'TestInternetDownloadSpeedRequest',
    examples: [{ url: 'https://storage.googleapis.com/reliability-speedtest/random.txt' }],
  },
)

export type TestInternetDownloadSpeedRequest = Static<typeof TestInternetDownloadSpeedRequestSchema>

export const CastLocalAuthorizationTokenSecurityScheme = {
  description:
    'Local authorization token. For more details, check the [Authentication section](#section/Google-Home-Local-API/Authentication).',
  in: 'header',
  name: 'cast-local-authorization-token',
  type: 'apiKey',
  'x-testValue': '',
}
