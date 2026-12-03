import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessibilityRequestSchema = v.pipe(
  v.object({ endpoint_enabled: v.boolean(), hotword_enabled: v.boolean() }),
  v.metadata({ examples: [{ endpoint_enabled: false, hotword_enabled: false }] }),
)

export type AccessibilityRequest = v.InferOutput<typeof AccessibilityRequestSchema>

export const DatePatternSchema = v.pipe(
  v.object({
    day: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    month: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ day: 15, month: 1, year: 2018 }] }),
)

export type DatePattern = v.InferOutput<typeof DatePatternSchema>

export const TimePatternSchema = v.pipe(
  v.object({
    hour: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    minute: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    second: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ hour: 6, minute: 50, second: 0 }] }),
)

export type TimePattern = v.InferOutput<typeof TimePatternSchema>

export const AlarmSchema = v.pipe(
  v.object({
    date_pattern: DatePatternSchema,
    fire_time: v.number(),
    id: v.string(),
    status: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    time_pattern: TimePatternSchema,
  }),
  v.metadata({
    examples: [
      {
        date_pattern: { day: 15, month: 1, year: 2018 },
        fire_time: 1515995400000,
        id: 'alarm/xxx',
        status: 1,
        time_pattern: { hour: 6, minute: 50, second: 0 },
      },
    ],
  }),
)

export type Alarm = v.InferOutput<typeof AlarmSchema>

export const AlarmVolumeRequestSchema = v.pipe(
  v.object({
    volume: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ volume: 1 }] }),
)

export type AlarmVolumeRequest = v.InferOutput<typeof AlarmVolumeRequestSchema>

export const AoghSchema = v.pipe(
  v.object({ aogh_api_version: v.string() }),
  v.metadata({ examples: [{ aogh_api_version: '2' }] }),
)

export type Aogh = v.InferOutput<typeof AoghSchema>

export const AppDeviceIDRequestSchema = v.pipe(
  v.object({ app_id: v.string() }),
  v.metadata({ examples: [{ app_id: 'E8C28D3C' }] }),
)

export type AppDeviceIDRequest = v.InferOutput<typeof AppDeviceIDRequestSchema>

export const AudioSchema = v.pipe(
  v.object({ digital: v.boolean() }),
  v.metadata({ examples: [{ digital: false }] }),
)

export type Audio = v.InferOutput<typeof AudioSchema>

export const BuildInfoSchema = v.pipe(
  v.object({
    build_type: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cast_build_revision: v.string(),
    cast_control_version: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    preview_channel_state: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    release_track: v.string(),
    system_build_number: v.string(),
  }),
  v.metadata({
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
  }),
)

export type BuildInfo = v.InferOutput<typeof BuildInfoSchema>

export const CapabilitiesSchema = v.pipe(
  v.object({
    aogh_supported: v.boolean(),
    assistant_supported: v.boolean(),
    audio_hdr_supported: v.boolean(),
    audio_surround_mode_supported: v.boolean(),
    ble_supported: v.boolean(),
    bluetooth_audio_sink_supported: v.boolean(),
    bluetooth_audio_source_supported: v.boolean(),
    bluetooth_supported: v.boolean(),
    cloudcast_supported: v.boolean(),
    content_filters_supported: v.boolean(),
    display_supported: v.boolean(),
    fdr_supported: v.boolean(),
    hdmi_prefer_50hz_supported: v.boolean(),
    hdmi_prefer_high_fps_supported: v.boolean(),
    hotspot_supported: v.boolean(),
    https_setup_supported: v.boolean(),
    input_management_supported: v.boolean(),
    keep_hotspot_until_connected_supported: v.boolean(),
    multi_user_supported: v.boolean(),
    multichannel_group_supported: v.boolean(),
    multizone_supported: v.boolean(),
    night_mode_supported: v.boolean(),
    night_mode_supported_v2: v.boolean(),
    opencast_supported: v.boolean(),
    preview_channel_supported: v.boolean(),
    reboot_supported: v.boolean(),
    remote_ducking_supported: v.boolean(),
    separate_tts_volume_supported: v.boolean(),
    setup_supported: v.boolean(),
    sleep_mode_supported: v.boolean(),
    stats_supported: v.boolean(),
    system_sound_effects_supported: v.boolean(),
    user_eq_supported: v.boolean(),
    wifi_auto_save_supported: v.boolean(),
    wifi_regulatory_domain_locked: v.boolean(),
    wifi_supported: v.boolean(),
  }),
  v.metadata({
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
  }),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const ChangeDiscoverabilityRequestSchema = v.pipe(
  v.object({ enable_discovery: v.boolean() }),
  v.metadata({ examples: [{ enable_discovery: true }] }),
)

export type ChangeDiscoverabilityRequest = v.InferOutput<typeof ChangeDiscoverabilityRequestSchema>

export const CheckReadyStatusRequestSchema = v.pipe(
  v.object({ play_ready_message: v.boolean(), user_id: v.string() }),
  v.metadata({ examples: [{ play_ready_message: true, user_id: 'xxxxx' }] }),
)

export type CheckReadyStatusRequest = v.InferOutput<typeof CheckReadyStatusRequestSchema>

export const DeviceSchema = v.pipe(
  v.object({
    bond_date: v.number(),
    device_class: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    device_type: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    last_connect_date: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    mac_address: v.string(),
    name: v.string(),
    rssi: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    service_uuids: v.array(v.string()),
  }),
  v.metadata({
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
  }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const ConnectedDeviceSchema = v.pipe(
  v.object({
    device: DeviceSchema,
    enabled_profiles: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  v.metadata({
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
  }),
)

export type ConnectedDevice = v.InferOutput<typeof ConnectedDeviceSchema>

export const ConnecttoWiFiNetworkRequestSchema = v.pipe(
  v.object({
    bssid: v.string(),
    enc_passwd: v.string(),
    signal_level: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ssid: v.string(),
    wpa_auth: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wpa_cipher: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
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
  }),
)

export type ConnecttoWiFiNetworkRequest = v.InferOutput<typeof ConnecttoWiFiNetworkRequestSchema>

export const DeleteAlarmsandTimersRequestSchema = v.pipe(
  v.object({ ids: v.array(v.string()) }),
  v.metadata({ examples: [{ ids: ['timer/xxx', 'alarm/xxx'] }] }),
)

export type DeleteAlarmsandTimersRequest = v.InferOutput<typeof DeleteAlarmsandTimersRequestSchema>

export const IconListSchema = v.pipe(
  v.object({
    depth: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mimetype: v.string(),
    url: v.string(),
    width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [{ depth: 32, height: 55, mimetype: 'image/png', url: '/setup/icon.png', width: 98 }],
  }),
)

export type IconList = v.InferOutput<typeof IconListSchema>

export const LocaleSchema = v.pipe(
  v.object({ display_string: v.string() }),
  v.metadata({ examples: [{ display_string: 'English (United States)' }] }),
)

export type Locale = v.InferOutput<typeof LocaleSchema>

export const TimezoneSchema = v.pipe(
  v.object({
    display_string: v.string(),
    offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ display_string: 'India Standard Time (Kolkata)', offset: 330 }] }),
)

export type Timezone = v.InferOutput<typeof TimezoneSchema>

export const DetailSchema = v.pipe(
  v.object({ icon_list: v.array(IconListSchema), locale: LocaleSchema, timezone: TimezoneSchema }),
  v.metadata({
    examples: [
      {
        icon_list: [
          { depth: 32, height: 55, mimetype: 'image/png', url: '/setup/icon.png', width: 98 },
        ],
        locale: { display_string: 'English (United States)' },
        timezone: { display_string: 'India Standard Time (Kolkata)', offset: 330 },
      },
    ],
  }),
)

export type Detail = v.InferOutput<typeof DetailSchema>

export const DeviceInfoSchema = v.pipe(
  v.object({
    '4k_blocked': v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    capabilities: CapabilitiesSchema,
    cloud_device_id: v.string(),
    factory_country_code: v.string(),
    hotspot_bssid: v.string(),
    local_authorization_token_hash: v.string(),
    mac_address: v.string(),
    manufacturer: v.string(),
    model_name: v.string(),
    product_name: v.string(),
    public_key: v.string(),
    ssdp_udn: v.string(),
    uma_client_id: v.string(),
    uptime: v.number(),
    weave_device_id: v.string(),
  }),
  v.metadata({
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
  }),
)

export type DeviceInfo = v.InferOutput<typeof DeviceInfoSchema>

export const MultizoneSchema = v.pipe(
  v.object({
    audio_output_delay: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    audio_output_delay_hdmi: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    audio_output_delay_oem: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    aux_in_group: v.string(),
    dynamic_groups: v.array(v.string()),
    groups: v.array(v.string()),
    multichannel_status: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  v.metadata({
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
  }),
)

export type Multizone = v.InferOutput<typeof MultizoneSchema>

export const NetSchema = v.pipe(
  v.object({ ethernet_connected: v.boolean(), ip_address: v.string(), online: v.boolean() }),
  v.metadata({
    examples: [{ ethernet_connected: false, ip_address: '192.168.0.18', online: true }],
  }),
)

export type Net = v.InferOutput<typeof NetSchema>

export const WindowSchema = v.pipe(
  v.object({
    days: v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    length_hours: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    start_hour: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 6, start_hour: 23 }] }),
)

export type Window = v.InferOutput<typeof WindowSchema>

export const NightModeParamsSchema = v.pipe(
  v.object({
    device_override_do_not_disturb: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    do_not_disturb: v.boolean(),
    enabled: v.boolean(),
    led_brightness: v.number(),
    volume: v.number(),
    windows: v.array(WindowSchema),
  }),
  v.metadata({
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
  }),
)

export type NightModeParams = v.InferOutput<typeof NightModeParamsSchema>

export const OpencastSchema = v.pipe(
  v.object({ pin_code: v.string() }),
  v.metadata({ examples: [{ pin_code: '' }] }),
)

export type Opencast = v.InferOutput<typeof OpencastSchema>

export const OptInSchema = v.pipe(
  v.object({
    audio_hdr: v.boolean(),
    audio_surround_mode: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    autoplay_on_signal: v.boolean(),
    cloud_ipc: v.boolean(),
    hdmi_prefer_50hz: v.boolean(),
    hdmi_prefer_high_fps: v.boolean(),
    managed_mode: v.boolean(),
    opencast: v.boolean(),
    preview_channel: v.boolean(),
    remote_ducking: v.boolean(),
    stats: v.boolean(),
    ui_flipped: v.boolean(),
    wpa3_support_enabled: v.boolean(),
  }),
  v.metadata({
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
  }),
)

export type OptIn = v.InferOutput<typeof OptInSchema>

export const ProxySchema = v.pipe(
  v.object({ mode: v.string() }),
  v.metadata({ examples: [{ mode: 'system' }] }),
)

export type Proxy = v.InferOutput<typeof ProxySchema>

export const SettingsSchema = v.pipe(
  v.object({
    closed_caption: v.object({}),
    control_notifications: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    country_code: v.string(),
    locale: v.string(),
    network_standby: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    system_sound_effects: v.boolean(),
    time_format: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    timezone: v.string(),
    wake_on_cast: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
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
  }),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const StatsSchema = v.pipe(
  v.object({
    num_check_connectivity: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    num_connect_wifi: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    num_connected_wifi_not_saved: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    num_initial_eureka_info: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    num_obtain_ip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
      {
        num_check_connectivity: 0,
        num_connect_wifi: 0,
        num_connected_wifi_not_saved: 0,
        num_initial_eureka_info: 0,
        num_obtain_ip: 0,
      },
    ],
  }),
)

export type Stats = v.InferOutput<typeof StatsSchema>

export const SetupSchema = v.pipe(
  v.object({
    qr_ssid_suffix: v.string(),
    setup_state: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ssid_suffix: v.string(),
    stats: StatsSchema,
    tos_accepted: v.boolean(),
  }),
  v.metadata({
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
  }),
)

export type Setup = v.InferOutput<typeof SetupSchema>

export const SignSchema = v.pipe(
  v.object({
    certificate: v.string(),
    intermediate_certs: v.array(v.string()),
    nonce: v.string(),
    signed_data: v.string(),
  }),
  v.metadata({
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
  }),
)

export type Sign = v.InferOutput<typeof SignSchema>

export const HighShelfSchema = v.pipe(
  v.object({
    frequency: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    gain_db: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    quality: v.number(),
  }),
  v.metadata({ examples: [{ frequency: 4500, gain_db: 0, quality: 0.707 }] }),
)

export type HighShelf = v.InferOutput<typeof HighShelfSchema>

export const LowShelfSchema = v.pipe(
  v.object({
    frequency: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    gain_db: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    quality: v.number(),
  }),
  v.metadata({ examples: [{ frequency: 150, gain_db: 0, quality: 0.707 }] }),
)

export type LowShelf = v.InferOutput<typeof LowShelfSchema>

export const UserEqSchema = v.pipe(
  v.object({
    high_shelf: HighShelfSchema,
    low_shelf: LowShelfSchema,
    max_peaking_eqs: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    peaking_eqs: v.array(v.string()),
  }),
  v.metadata({
    examples: [
      {
        high_shelf: { frequency: 4500, gain_db: 0, quality: 0.707 },
        low_shelf: { frequency: 150, gain_db: 0, quality: 0.707 },
        max_peaking_eqs: 0,
        peaking_eqs: [],
      },
    ],
  }),
)

export type UserEq = v.InferOutput<typeof UserEqSchema>

export const WifiSchema = v.pipe(
  v.object({
    bssid: v.string(),
    has_changes: v.boolean(),
    noise_level: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    signal_level: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ssid: v.string(),
    wpa_configured: v.boolean(),
    wpa_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wpa_state: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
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
  }),
)

export type Wifi = v.InferOutput<typeof WifiSchema>

export const Example1Schema = v.pipe(
  v.object({
    aogh: AoghSchema,
    audio: AudioSchema,
    build_info: BuildInfoSchema,
    detail: DetailSchema,
    device_info: DeviceInfoSchema,
    multizone: MultizoneSchema,
    name: v.string(),
    net: NetSchema,
    night_mode_params: NightModeParamsSchema,
    opencast: OpencastSchema,
    opt_in: OptInSchema,
    proxy: ProxySchema,
    settings: SettingsSchema,
    setup: SetupSchema,
    sign: SignSchema,
    user_eq: UserEqSchema,
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wifi: WifiSchema,
  }),
  v.metadata({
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
  }),
)

export type Example1 = v.InferOutput<typeof Example1Schema>

export const Example11Schema = v.pipe(
  v.object({ app_device_id: v.string(), certificate: v.string(), signed_data: v.string() }),
  v.metadata({
    examples: [
      {
        app_device_id: '...',
        certificate: '-----BEGIN CERTIFICATE-----\nMIID...Oeb0\n-----END CERTIFICATE-----\n',
        signed_data: 'HAjp...',
      },
    ],
  }),
)

export type Example11 = v.InferOutput<typeof Example11Schema>

export const RemoteSinkSchema = v.pipe(
  v.object({
    bond_date: v.number(),
    device_class: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    device_type: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    last_connect_date: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    mac_address: v.string(),
    name: v.string(),
    rssi: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    service_uuids: v.array(v.string()),
  }),
  v.metadata({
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
  }),
)

export type RemoteSink = v.InferOutput<typeof RemoteSinkSchema>

export const Example110Schema = v.pipe(
  v.object({
    audio_mode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    connected_devices: v.array(ConnectedDeviceSchema),
    connecting_devices: v.array(v.string()),
    discovery_enabled: v.boolean(),
    remote_sink: RemoteSinkSchema,
    scanning_enabled: v.boolean(),
  }),
  v.metadata({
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
  }),
)

export type Example110 = v.InferOutput<typeof Example110Schema>

export const Example111Schema = v.pipe(
  v.object({
    bond_date: v.number(),
    device_class: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    device_type: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    last_connect_date: v.number(),
    mac_address: v.string(),
    name: v.string(),
    rssi: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    service_uuids: v.array(v.string()),
  }),
  v.metadata({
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
  }),
)

export type Example111 = v.InferOutput<typeof Example111Schema>

export const Example112Schema = v.pipe(
  v.object({
    device_class: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    device_type: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    expected_profiles: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    mac_address: v.string(),
    name: v.string(),
    rssi: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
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
  }),
)

export type Example112 = v.InferOutput<typeof Example112Schema>

export const Example113Schema = v.pipe(
  v.object({
    ssid: v.string(),
    wpa_auth: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wpa_cipher: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wpa_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ ssid: 'Wifi name', wpa_auth: 7, wpa_cipher: 4, wpa_id: 0 }] }),
)

export type Example113 = v.InferOutput<typeof Example113Schema>

export const Example114Schema = v.pipe(
  v.object({
    bssid: v.string(),
    signal_level: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ssid: v.string(),
    wpa_auth: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wpa_cipher: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    wpa_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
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
  }),
)

export type Example114 = v.InferOutput<typeof Example114Schema>

export const Example12Schema = v.pipe(
  v.object({ token: v.string() }),
  v.metadata({ examples: [{ token: 'ADtq...' }] }),
)

export type Example12 = v.InferOutput<typeof Example12Schema>

export const Example13Schema = v.pipe(
  v.object({
    can_enroll: v.boolean(),
    enrollment_state: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    error_code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ready: v.boolean(),
    retryable: v.boolean(),
  }),
  v.metadata({
    examples: [
      { can_enroll: true, enrollment_state: 0, error_code: 0, ready: false, retryable: true },
    ],
  }),
)

export type Example13 = v.InferOutput<typeof Example13Schema>

export const Example14Schema = v.pipe(
  v.object({
    display_string: v.string(),
    offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    timezone: v.string(),
  }),
  v.metadata({
    examples: [
      { display_string: 'Samoa Standard Time (Midway)', offset: -660, timezone: 'Pacific/Midway' },
    ],
  }),
)

export type Example14 = v.InferOutput<typeof Example14Schema>

export const Example15Schema = v.pipe(
  v.object({ display_string: v.string(), locale: v.string() }),
  v.metadata({ examples: [{ display_string: 'Amharic - አማርኛ', locale: 'am' }] }),
)

export type Example15 = v.InferOutput<typeof Example15Schema>

export const Example16Schema = v.pipe(
  v.object({
    bytes_received: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    response_code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    time_for_data_fetch: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    time_for_http_response: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  v.metadata({
    examples: [
      {
        bytes_received: 31457280,
        response_code: 200,
        time_for_data_fetch: 4722,
        time_for_http_response: 316,
      },
    ],
  }),
)

export type Example16 = v.InferOutput<typeof Example16Schema>

export const Window2Schema = v.pipe(
  v.object({
    days: v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    length_hours: v.number(),
    start_hour: v.number(),
  }),
  v.metadata({ examples: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 8, start_hour: 22 }] }),
)

export type Window2 = v.InferOutput<typeof Window2Schema>

export const Example17Schema = v.pipe(
  v.object({
    do_not_disturb: v.boolean(),
    enabled: v.boolean(),
    led_brightness: v.number(),
    volume: v.number(),
    windows: v.array(Window2Schema),
  }),
  v.metadata({
    examples: [
      {
        do_not_disturb: true,
        enabled: false,
        led_brightness: 0.44999998807907104,
        volume: 0.46000000834465027,
        windows: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 8, start_hour: 22 }],
      },
    ],
  }),
)

export type Example17 = v.InferOutput<typeof Example17Schema>

export const TimerSchema = v.pipe(
  v.object({
    fire_time: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.string(),
    original_duration: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    status: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [{ fire_time: 1516176765589, id: 'timer/xxx', original_duration: 20000, status: 1 }],
  }),
)

export type Timer = v.InferOutput<typeof TimerSchema>

export const Example18Schema = v.pipe(
  v.object({ alarm: v.array(AlarmSchema), timer: v.array(TimerSchema) }),
  v.metadata({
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
  }),
)

export type Example18 = v.InferOutput<typeof Example18Schema>

export const Example19Schema = v.pipe(
  v.object({ success: v.boolean() }),
  v.metadata({ examples: [{ success: true }] }),
)

export type Example19 = v.InferOutput<typeof Example19Schema>

export const ForgetWiFiNetworkRequestSchema = v.pipe(
  v.object({
    wpa_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ wpa_id: 0 }] }),
)

export type ForgetWiFiNetworkRequest = v.InferOutput<typeof ForgetWiFiNetworkRequestSchema>

export const ForgetpaireddeviceRequestSchema = v.pipe(
  v.object({ bond: v.boolean(), mac_address: v.string() }),
  v.metadata({ examples: [{ bond: false, mac_address: 'xx:xx:xx:xx:xx:xx' }] }),
)

export type ForgetpaireddeviceRequest = v.InferOutput<typeof ForgetpaireddeviceRequestSchema>

export const GetcurrentstateSchema = v.pipe(
  v.object({ notifications_enabled: v.boolean() }),
  v.metadata({ examples: [{ notifications_enabled: true }] }),
)

export type Getcurrentstate = v.InferOutput<typeof GetcurrentstateSchema>

export const GetcurrentvaluesSchema = v.pipe(
  v.object({ endpoint_enabled: v.boolean(), hotword_enabled: v.boolean() }),
  v.metadata({ examples: [{ endpoint_enabled: false, hotword_enabled: false }] }),
)

export type Getcurrentvalues = v.InferOutput<typeof GetcurrentvaluesSchema>

export const GetvolumeSchema = v.pipe(
  v.object({ volume: v.number() }),
  v.metadata({ examples: [{ volume: 1 }] }),
)

export type Getvolume = v.InferOutput<typeof GetvolumeSchema>

export const HighShelf1Schema = v.pipe(
  v.object({
    gain_db: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ gain_db: 0 }] }),
)

export type HighShelf1 = v.InferOutput<typeof HighShelf1Schema>

export const LowShelf1Schema = v.pipe(
  v.object({
    gain_db: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ gain_db: 0 }] }),
)

export type LowShelf1 = v.InferOutput<typeof LowShelf1Schema>

export const NightModesettingsRequestSchema = v.pipe(
  v.object({
    demo_to_user: v.boolean(),
    do_not_disturb: v.boolean(),
    enabled: v.boolean(),
    led_brightness: v.number(),
    volume: v.number(),
    windows: v.array(WindowSchema),
  }),
  v.metadata({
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
  }),
)

export type NightModesettingsRequest = v.InferOutput<typeof NightModesettingsRequestSchema>

export const OptIn1Schema = v.pipe(
  v.object({
    opencast: v.boolean(),
    preview_channel: v.boolean(),
    remote_ducking: v.boolean(),
    stats: v.boolean(),
  }),
  v.metadata({
    examples: [{ opencast: true, preview_channel: true, remote_ducking: true, stats: true }],
  }),
)

export type OptIn1 = v.InferOutput<typeof OptIn1Schema>

export const PairwithSpeakerRequestSchema = v.pipe(
  v.object({
    connect: v.boolean(),
    mac_address: v.string(),
    profile: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ connect: true, mac_address: '54:13:79:49:19:22', profile: 2 }] }),
)

export type PairwithSpeakerRequest = v.InferOutput<typeof PairwithSpeakerRequestSchema>

export const RebootandFactoryResetRequestSchema = v.pipe(
  v.object({ params: v.string() }),
  v.metadata({ examples: [{ params: 'now' }] }),
)

export type RebootandFactoryResetRequest = v.InferOutput<typeof RebootandFactoryResetRequestSchema>

export const ScanfordevicesRequestSchema = v.pipe(
  v.object({
    clear_results: v.boolean(),
    enable: v.boolean(),
    timeout: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ clear_results: true, enable: true, timeout: 60 }] }),
)

export type ScanfordevicesRequest = v.InferOutput<typeof ScanfordevicesRequestSchema>

export const SetEqualizerValuesRequestSchema = v.pipe(
  v.object({ high_shelf: HighShelf1Schema, low_shelf: LowShelf1Schema }),
  v.metadata({ examples: [{ high_shelf: { gain_db: 0 }, low_shelf: { gain_db: 0 } }] }),
)

export type SetEqualizerValuesRequest = v.InferOutput<typeof SetEqualizerValuesRequestSchema>

export const Settings1Schema = v.pipe(
  v.object({
    control_notifications: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  v.metadata({ examples: [{ control_notifications: 2 }] }),
)

export type Settings1 = v.InferOutput<typeof Settings1Schema>

export const SetEurekaInfoRequestSchema = v.pipe(
  v.object({ name: v.string(), opt_in: OptIn1Schema, settings: Settings1Schema }),
  v.metadata({
    examples: [
      {
        name: 'Living Room',
        opt_in: { opencast: true, preview_channel: true, remote_ducking: true, stats: true },
        settings: { control_notifications: 2 },
      },
    ],
  }),
)

export type SetEurekaInfoRequest = v.InferOutput<typeof SetEurekaInfoRequestSchema>

export const TestInternetDownloadSpeedRequestSchema = v.pipe(
  v.object({ url: v.string() }),
  v.metadata({
    examples: [{ url: 'https://storage.googleapis.com/reliability-speedtest/random.txt' }],
  }),
)

export type TestInternetDownloadSpeedRequest = v.InferOutput<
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
  json: AccessibilityRequestSchema,
  response: GetcurrentvaluesSchema,
})

export const getAssistantAlarmsHandler = defineHandler({ response: Example18Schema })

export const postAssistantAlarmsDeleteHandler = defineHandler({
  json: DeleteAlarmsandTimersRequestSchema,
  response: Example19Schema,
})

export const postAssistantAlarmsVolumeHandler = defineHandler({
  json: AlarmVolumeRequestSchema,
  response: GetvolumeSchema,
})

export const postAssistantCheckReadyStatusHandler = defineHandler({
  json: CheckReadyStatusRequestSchema,
  response: Example13Schema,
})

export const postAssistantNotificationsHandler = defineHandler({
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: GetcurrentstateSchema,
})

export const postAssistantSetNightModeParamsHandler = defineHandler({
  json: NightModesettingsRequestSchema,
  response: Example17Schema,
})

export const postBluetoothBondHandler = defineHandler({ json: ForgetpaireddeviceRequestSchema })

export const postBluetoothConnectHandler = defineHandler({ json: PairwithSpeakerRequestSchema })

export const postBluetoothDiscoveryHandler = defineHandler({
  json: ChangeDiscoverabilityRequestSchema,
})

export const getBluetoothGetBondedHandler = defineHandler({ response: v.array(Example111Schema) })

export const postBluetoothScanHandler = defineHandler({ json: ScanfordevicesRequestSchema })

export const getBluetoothScanResultsHandler = defineHandler({ response: v.array(Example112Schema) })

export const getBluetoothStatusHandler = defineHandler({ response: Example110Schema })

export const getConfiguredNetworksHandler = defineHandler({ response: v.array(Example113Schema) })

export const postConnectWifiHandler = defineHandler({ json: ConnecttoWiFiNetworkRequestSchema })

export const getEurekaInfoHandler = defineHandler({
  query: v.object({
    params: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh',
        ],
      }),
    ),
    options: v.pipe(v.string(), v.metadata({ examples: ['detail,sign'] })),
    nonce: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [1234512345] }),
    ),
  }),
  response: Example1Schema,
})

export const postForgetWifiHandler = defineHandler({ json: ForgetWiFiNetworkRequestSchema })

export const postGetAppDeviceIdHandler = defineHandler({
  json: AppDeviceIDRequestSchema,
  response: Example11Schema,
})

export const getIconPngHandler = defineHandler({})

export const getOfferHandler = defineHandler({ response: Example12Schema })

export const postRebootHandler = defineHandler({ json: RebootandFactoryResetRequestSchema })

export const getScanResultsHandler = defineHandler({ response: v.array(Example114Schema) })

export const postScanWifiHandler = defineHandler({})

export const postSetEurekaInfoHandler = defineHandler({ json: SetEurekaInfoRequestSchema })

export const getSupportedLocalesHandler = defineHandler({ response: v.array(Example15Schema) })

export const getSupportedTimezonesHandler = defineHandler({ response: v.array(Example14Schema) })

export const postTestInternetDownloadSpeedHandler = defineHandler({
  json: TestInternetDownloadSpeedRequestSchema,
  response: Example16Schema,
})

export const postUserEqSetEqualizerHandler = defineHandler({
  json: SetEqualizerValuesRequestSchema,
})
