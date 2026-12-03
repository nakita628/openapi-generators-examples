import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessibilityRequestSchema = z
  .object({ endpoint_enabled: z.boolean(), hotword_enabled: z.boolean() })
  .meta({ examples: [{ endpoint_enabled: false, hotword_enabled: false }] })

export type AccessibilityRequest = z.infer<typeof AccessibilityRequestSchema>

export const DatePatternSchema = z
  .object({ day: z.int32(), month: z.int32(), year: z.int32() })
  .meta({ examples: [{ day: 15, month: 1, year: 2018 }] })

export type DatePattern = z.infer<typeof DatePatternSchema>

export const TimePatternSchema = z
  .object({ hour: z.int32(), minute: z.int32(), second: z.int32() })
  .meta({ examples: [{ hour: 6, minute: 50, second: 0 }] })

export type TimePattern = z.infer<typeof TimePatternSchema>

export const AlarmSchema = z
  .object({
    date_pattern: DatePatternSchema,
    fire_time: z.number(),
    id: z.string(),
    status: z.int32(),
    time_pattern: TimePatternSchema,
  })
  .meta({
    examples: [
      {
        date_pattern: { day: 15, month: 1, year: 2018 },
        fire_time: 1515995400000,
        id: 'alarm/xxx',
        status: 1,
        time_pattern: { hour: 6, minute: 50, second: 0 },
      },
    ],
  })

export type Alarm = z.infer<typeof AlarmSchema>

export const AlarmVolumeRequestSchema = z
  .object({ volume: z.int32() })
  .meta({ examples: [{ volume: 1 }] })

export type AlarmVolumeRequest = z.infer<typeof AlarmVolumeRequestSchema>

export const AoghSchema = z
  .object({ aogh_api_version: z.string() })
  .meta({ examples: [{ aogh_api_version: '2' }] })

export type Aogh = z.infer<typeof AoghSchema>

export const AppDeviceIDRequestSchema = z
  .object({ app_id: z.string() })
  .meta({ examples: [{ app_id: 'E8C28D3C' }] })

export type AppDeviceIDRequest = z.infer<typeof AppDeviceIDRequestSchema>

export const AudioSchema = z
  .object({ digital: z.boolean() })
  .meta({ examples: [{ digital: false }] })

export type Audio = z.infer<typeof AudioSchema>

export const BuildInfoSchema = z
  .object({
    build_type: z.int32(),
    cast_build_revision: z.string(),
    cast_control_version: z.int32(),
    preview_channel_state: z.int32(),
    release_track: z.string(),
    system_build_number: z.string(),
  })
  .meta({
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
  })

export type BuildInfo = z.infer<typeof BuildInfoSchema>

export const CapabilitiesSchema = z
  .object({
    aogh_supported: z.boolean(),
    assistant_supported: z.boolean(),
    audio_hdr_supported: z.boolean(),
    audio_surround_mode_supported: z.boolean(),
    ble_supported: z.boolean(),
    bluetooth_audio_sink_supported: z.boolean(),
    bluetooth_audio_source_supported: z.boolean(),
    bluetooth_supported: z.boolean(),
    cloudcast_supported: z.boolean(),
    content_filters_supported: z.boolean(),
    display_supported: z.boolean(),
    fdr_supported: z.boolean(),
    hdmi_prefer_50hz_supported: z.boolean(),
    hdmi_prefer_high_fps_supported: z.boolean(),
    hotspot_supported: z.boolean(),
    https_setup_supported: z.boolean(),
    input_management_supported: z.boolean(),
    keep_hotspot_until_connected_supported: z.boolean(),
    multi_user_supported: z.boolean(),
    multichannel_group_supported: z.boolean(),
    multizone_supported: z.boolean(),
    night_mode_supported: z.boolean(),
    night_mode_supported_v2: z.boolean(),
    opencast_supported: z.boolean(),
    preview_channel_supported: z.boolean(),
    reboot_supported: z.boolean(),
    remote_ducking_supported: z.boolean(),
    separate_tts_volume_supported: z.boolean(),
    setup_supported: z.boolean(),
    sleep_mode_supported: z.boolean(),
    stats_supported: z.boolean(),
    system_sound_effects_supported: z.boolean(),
    user_eq_supported: z.boolean(),
    wifi_auto_save_supported: z.boolean(),
    wifi_regulatory_domain_locked: z.boolean(),
    wifi_supported: z.boolean(),
  })
  .meta({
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
  })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const ChangeDiscoverabilityRequestSchema = z
  .object({ enable_discovery: z.boolean() })
  .meta({ examples: [{ enable_discovery: true }] })

export type ChangeDiscoverabilityRequest = z.infer<typeof ChangeDiscoverabilityRequestSchema>

export const CheckReadyStatusRequestSchema = z
  .object({ play_ready_message: z.boolean(), user_id: z.string() })
  .meta({ examples: [{ play_ready_message: true, user_id: 'xxxxx' }] })

export type CheckReadyStatusRequest = z.infer<typeof CheckReadyStatusRequestSchema>

export const DeviceSchema = z
  .object({
    bond_date: z.number(),
    device_class: z.int32(),
    device_type: z.int32(),
    last_connect_date: z.int32(),
    mac_address: z.string(),
    name: z.string(),
    rssi: z.int32(),
    service_uuids: z.array(z.string()),
  })
  .meta({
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
  })

export type Device = z.infer<typeof DeviceSchema>

export const ConnectedDeviceSchema = z
  .object({ device: DeviceSchema, enabled_profiles: z.int32() })
  .meta({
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
  })

export type ConnectedDevice = z.infer<typeof ConnectedDeviceSchema>

export const ConnecttoWiFiNetworkRequestSchema = z
  .object({
    bssid: z.string(),
    enc_passwd: z.string(),
    signal_level: z.int32(),
    ssid: z.string(),
    wpa_auth: z.int32(),
    wpa_cipher: z.int32(),
  })
  .meta({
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
  })

export type ConnecttoWiFiNetworkRequest = z.infer<typeof ConnecttoWiFiNetworkRequestSchema>

export const DeleteAlarmsandTimersRequestSchema = z
  .object({ ids: z.array(z.string()) })
  .meta({ examples: [{ ids: ['timer/xxx', 'alarm/xxx'] }] })

export type DeleteAlarmsandTimersRequest = z.infer<typeof DeleteAlarmsandTimersRequestSchema>

export const IconListSchema = z
  .object({
    depth: z.int32(),
    height: z.int32(),
    mimetype: z.string(),
    url: z.string(),
    width: z.int32(),
  })
  .meta({
    examples: [{ depth: 32, height: 55, mimetype: 'image/png', url: '/setup/icon.png', width: 98 }],
  })

export type IconList = z.infer<typeof IconListSchema>

export const LocaleSchema = z
  .object({ display_string: z.string() })
  .meta({ examples: [{ display_string: 'English (United States)' }] })

export type Locale = z.infer<typeof LocaleSchema>

export const TimezoneSchema = z
  .object({ display_string: z.string(), offset: z.int32() })
  .meta({ examples: [{ display_string: 'India Standard Time (Kolkata)', offset: 330 }] })

export type Timezone = z.infer<typeof TimezoneSchema>

export const DetailSchema = z
  .object({ icon_list: z.array(IconListSchema), locale: LocaleSchema, timezone: TimezoneSchema })
  .meta({
    examples: [
      {
        icon_list: [
          { depth: 32, height: 55, mimetype: 'image/png', url: '/setup/icon.png', width: 98 },
        ],
        locale: { display_string: 'English (United States)' },
        timezone: { display_string: 'India Standard Time (Kolkata)', offset: 330 },
      },
    ],
  })

export type Detail = z.infer<typeof DetailSchema>

export const DeviceInfoSchema = z
  .object({
    '4k_blocked': z.int32(),
    capabilities: CapabilitiesSchema,
    cloud_device_id: z.string(),
    factory_country_code: z.string(),
    hotspot_bssid: z.string(),
    local_authorization_token_hash: z.string(),
    mac_address: z.string(),
    manufacturer: z.string(),
    model_name: z.string(),
    product_name: z.string(),
    public_key: z.string(),
    ssdp_udn: z.string(),
    uma_client_id: z.string(),
    uptime: z.number(),
    weave_device_id: z.string(),
  })
  .meta({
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
  })

export type DeviceInfo = z.infer<typeof DeviceInfoSchema>

export const MultizoneSchema = z
  .object({
    audio_output_delay: z.int32(),
    audio_output_delay_hdmi: z.int32(),
    audio_output_delay_oem: z.int32(),
    aux_in_group: z.string(),
    dynamic_groups: z.array(z.string()),
    groups: z.array(z.string()),
    multichannel_status: z.int32(),
  })
  .meta({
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
  })

export type Multizone = z.infer<typeof MultizoneSchema>

export const NetSchema = z
  .object({ ethernet_connected: z.boolean(), ip_address: z.string(), online: z.boolean() })
  .meta({ examples: [{ ethernet_connected: false, ip_address: '192.168.0.18', online: true }] })

export type Net = z.infer<typeof NetSchema>

export const WindowSchema = z
  .object({ days: z.array(z.int32()), length_hours: z.int32(), start_hour: z.int32() })
  .meta({ examples: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 6, start_hour: 23 }] })

export type Window = z.infer<typeof WindowSchema>

export const NightModeParamsSchema = z
  .object({
    device_override_do_not_disturb: z.int32(),
    do_not_disturb: z.boolean(),
    enabled: z.boolean(),
    led_brightness: z.number(),
    volume: z.number(),
    windows: z.array(WindowSchema),
  })
  .meta({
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
  })

export type NightModeParams = z.infer<typeof NightModeParamsSchema>

export const OpencastSchema = z
  .object({ pin_code: z.string() })
  .meta({ examples: [{ pin_code: '' }] })

export type Opencast = z.infer<typeof OpencastSchema>

export const OptInSchema = z
  .object({
    audio_hdr: z.boolean(),
    audio_surround_mode: z.int32(),
    autoplay_on_signal: z.boolean(),
    cloud_ipc: z.boolean(),
    hdmi_prefer_50hz: z.boolean(),
    hdmi_prefer_high_fps: z.boolean(),
    managed_mode: z.boolean(),
    opencast: z.boolean(),
    preview_channel: z.boolean(),
    remote_ducking: z.boolean(),
    stats: z.boolean(),
    ui_flipped: z.boolean(),
    wpa3_support_enabled: z.boolean(),
  })
  .meta({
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
  })

export type OptIn = z.infer<typeof OptInSchema>

export const ProxySchema = z.object({ mode: z.string() }).meta({ examples: [{ mode: 'system' }] })

export type Proxy = z.infer<typeof ProxySchema>

export const SettingsSchema = z
  .object({
    closed_caption: z.object({}),
    control_notifications: z.int32(),
    country_code: z.string(),
    locale: z.string(),
    network_standby: z.int32(),
    system_sound_effects: z.boolean(),
    time_format: z.int32(),
    timezone: z.string(),
    wake_on_cast: z.int32(),
  })
  .meta({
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
  })

export type Settings = z.infer<typeof SettingsSchema>

export const StatsSchema = z
  .object({
    num_check_connectivity: z.int32(),
    num_connect_wifi: z.int32(),
    num_connected_wifi_not_saved: z.int32(),
    num_initial_eureka_info: z.int32(),
    num_obtain_ip: z.int32(),
  })
  .meta({
    examples: [
      {
        num_check_connectivity: 0,
        num_connect_wifi: 0,
        num_connected_wifi_not_saved: 0,
        num_initial_eureka_info: 0,
        num_obtain_ip: 0,
      },
    ],
  })

export type Stats = z.infer<typeof StatsSchema>

export const SetupSchema = z
  .object({
    qr_ssid_suffix: z.string(),
    setup_state: z.int32(),
    ssid_suffix: z.string(),
    stats: StatsSchema,
    tos_accepted: z.boolean(),
  })
  .meta({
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
  })

export type Setup = z.infer<typeof SetupSchema>

export const SignSchema = z
  .object({
    certificate: z.string(),
    intermediate_certs: z.array(z.string()),
    nonce: z.string(),
    signed_data: z.string(),
  })
  .meta({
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
  })

export type Sign = z.infer<typeof SignSchema>

export const HighShelfSchema = z
  .object({ frequency: z.int32(), gain_db: z.int32(), quality: z.number() })
  .meta({ examples: [{ frequency: 4500, gain_db: 0, quality: 0.707 }] })

export type HighShelf = z.infer<typeof HighShelfSchema>

export const LowShelfSchema = z
  .object({ frequency: z.int32(), gain_db: z.int32(), quality: z.number() })
  .meta({ examples: [{ frequency: 150, gain_db: 0, quality: 0.707 }] })

export type LowShelf = z.infer<typeof LowShelfSchema>

export const UserEqSchema = z
  .object({
    high_shelf: HighShelfSchema,
    low_shelf: LowShelfSchema,
    max_peaking_eqs: z.int32(),
    peaking_eqs: z.array(z.string()),
  })
  .meta({
    examples: [
      {
        high_shelf: { frequency: 4500, gain_db: 0, quality: 0.707 },
        low_shelf: { frequency: 150, gain_db: 0, quality: 0.707 },
        max_peaking_eqs: 0,
        peaking_eqs: [],
      },
    ],
  })

export type UserEq = z.infer<typeof UserEqSchema>

export const WifiSchema = z
  .object({
    bssid: z.string(),
    has_changes: z.boolean(),
    noise_level: z.int32(),
    signal_level: z.int32(),
    ssid: z.string(),
    wpa_configured: z.boolean(),
    wpa_id: z.int32(),
    wpa_state: z.int32(),
  })
  .meta({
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
  })

export type Wifi = z.infer<typeof WifiSchema>

export const Example1Schema = z
  .object({
    aogh: AoghSchema,
    audio: AudioSchema,
    build_info: BuildInfoSchema,
    detail: DetailSchema,
    device_info: DeviceInfoSchema,
    multizone: MultizoneSchema,
    name: z.string(),
    net: NetSchema,
    night_mode_params: NightModeParamsSchema,
    opencast: OpencastSchema,
    opt_in: OptInSchema,
    proxy: ProxySchema,
    settings: SettingsSchema,
    setup: SetupSchema,
    sign: SignSchema,
    user_eq: UserEqSchema,
    version: z.int32(),
    wifi: WifiSchema,
  })
  .meta({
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
  })

export type Example1 = z.infer<typeof Example1Schema>

export const Example11Schema = z
  .object({ app_device_id: z.string(), certificate: z.string(), signed_data: z.string() })
  .meta({
    examples: [
      {
        app_device_id: '...',
        certificate: '-----BEGIN CERTIFICATE-----\nMIID...Oeb0\n-----END CERTIFICATE-----\n',
        signed_data: 'HAjp...',
      },
    ],
  })

export type Example11 = z.infer<typeof Example11Schema>

export const RemoteSinkSchema = z
  .object({
    bond_date: z.number(),
    device_class: z.int32(),
    device_type: z.int32(),
    last_connect_date: z.int32(),
    mac_address: z.string(),
    name: z.string(),
    rssi: z.int32(),
    service_uuids: z.array(z.string()),
  })
  .meta({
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
  })

export type RemoteSink = z.infer<typeof RemoteSinkSchema>

export const Example110Schema = z
  .object({
    audio_mode: z.int32(),
    connected_devices: z.array(ConnectedDeviceSchema),
    connecting_devices: z.array(z.string()),
    discovery_enabled: z.boolean(),
    remote_sink: RemoteSinkSchema,
    scanning_enabled: z.boolean(),
  })
  .meta({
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
  })

export type Example110 = z.infer<typeof Example110Schema>

export const Example111Schema = z
  .object({
    bond_date: z.number(),
    device_class: z.int32(),
    device_type: z.int32(),
    last_connect_date: z.number(),
    mac_address: z.string(),
    name: z.string(),
    rssi: z.int32(),
    service_uuids: z.array(z.string()),
  })
  .meta({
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
  })

export type Example111 = z.infer<typeof Example111Schema>

export const Example112Schema = z
  .object({
    device_class: z.int32(),
    device_type: z.int32(),
    expected_profiles: z.int32(),
    mac_address: z.string(),
    name: z.string(),
    rssi: z.int32(),
  })
  .meta({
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
  })

export type Example112 = z.infer<typeof Example112Schema>

export const Example113Schema = z
  .object({ ssid: z.string(), wpa_auth: z.int32(), wpa_cipher: z.int32(), wpa_id: z.int32() })
  .meta({ examples: [{ ssid: 'Wifi name', wpa_auth: 7, wpa_cipher: 4, wpa_id: 0 }] })

export type Example113 = z.infer<typeof Example113Schema>

export const Example114Schema = z
  .object({
    bssid: z.string(),
    signal_level: z.int32(),
    ssid: z.string(),
    wpa_auth: z.int32(),
    wpa_cipher: z.int32(),
    wpa_id: z.int32(),
  })
  .meta({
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
  })

export type Example114 = z.infer<typeof Example114Schema>

export const Example12Schema = z
  .object({ token: z.string() })
  .meta({ examples: [{ token: 'ADtq...' }] })

export type Example12 = z.infer<typeof Example12Schema>

export const Example13Schema = z
  .object({
    can_enroll: z.boolean(),
    enrollment_state: z.int32(),
    error_code: z.int32(),
    ready: z.boolean(),
    retryable: z.boolean(),
  })
  .meta({
    examples: [
      { can_enroll: true, enrollment_state: 0, error_code: 0, ready: false, retryable: true },
    ],
  })

export type Example13 = z.infer<typeof Example13Schema>

export const Example14Schema = z
  .object({ display_string: z.string(), offset: z.int32(), timezone: z.string() })
  .meta({
    examples: [
      { display_string: 'Samoa Standard Time (Midway)', offset: -660, timezone: 'Pacific/Midway' },
    ],
  })

export type Example14 = z.infer<typeof Example14Schema>

export const Example15Schema = z
  .object({ display_string: z.string(), locale: z.string() })
  .meta({ examples: [{ display_string: 'Amharic - አማርኛ', locale: 'am' }] })

export type Example15 = z.infer<typeof Example15Schema>

export const Example16Schema = z
  .object({
    bytes_received: z.int32(),
    response_code: z.int32(),
    time_for_data_fetch: z.int32(),
    time_for_http_response: z.int32(),
  })
  .meta({
    examples: [
      {
        bytes_received: 31457280,
        response_code: 200,
        time_for_data_fetch: 4722,
        time_for_http_response: 316,
      },
    ],
  })

export type Example16 = z.infer<typeof Example16Schema>

export const Window2Schema = z
  .object({ days: z.array(z.int32()), length_hours: z.number(), start_hour: z.number() })
  .meta({ examples: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 8, start_hour: 22 }] })

export type Window2 = z.infer<typeof Window2Schema>

export const Example17Schema = z
  .object({
    do_not_disturb: z.boolean(),
    enabled: z.boolean(),
    led_brightness: z.number(),
    volume: z.number(),
    windows: z.array(Window2Schema),
  })
  .meta({
    examples: [
      {
        do_not_disturb: true,
        enabled: false,
        led_brightness: 0.44999998807907104,
        volume: 0.46000000834465027,
        windows: [{ days: [0, 1, 2, 3, 4, 5, 6], length_hours: 8, start_hour: 22 }],
      },
    ],
  })

export type Example17 = z.infer<typeof Example17Schema>

export const TimerSchema = z
  .object({
    fire_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    id: z.string(),
    original_duration: z.int32(),
    status: z.int32(),
  })
  .meta({
    examples: [{ fire_time: 1516176765589, id: 'timer/xxx', original_duration: 20000, status: 1 }],
  })

export type Timer = z.infer<typeof TimerSchema>

export const Example18Schema = z
  .object({ alarm: z.array(AlarmSchema), timer: z.array(TimerSchema) })
  .meta({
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
  })

export type Example18 = z.infer<typeof Example18Schema>

export const Example19Schema = z
  .object({ success: z.boolean() })
  .meta({ examples: [{ success: true }] })

export type Example19 = z.infer<typeof Example19Schema>

export const ForgetWiFiNetworkRequestSchema = z
  .object({ wpa_id: z.int32() })
  .meta({ examples: [{ wpa_id: 0 }] })

export type ForgetWiFiNetworkRequest = z.infer<typeof ForgetWiFiNetworkRequestSchema>

export const ForgetpaireddeviceRequestSchema = z
  .object({ bond: z.boolean(), mac_address: z.string() })
  .meta({ examples: [{ bond: false, mac_address: 'xx:xx:xx:xx:xx:xx' }] })

export type ForgetpaireddeviceRequest = z.infer<typeof ForgetpaireddeviceRequestSchema>

export const GetcurrentstateSchema = z
  .object({ notifications_enabled: z.boolean() })
  .meta({ examples: [{ notifications_enabled: true }] })

export type Getcurrentstate = z.infer<typeof GetcurrentstateSchema>

export const GetcurrentvaluesSchema = z
  .object({ endpoint_enabled: z.boolean(), hotword_enabled: z.boolean() })
  .meta({ examples: [{ endpoint_enabled: false, hotword_enabled: false }] })

export type Getcurrentvalues = z.infer<typeof GetcurrentvaluesSchema>

export const GetvolumeSchema = z.object({ volume: z.number() }).meta({ examples: [{ volume: 1 }] })

export type Getvolume = z.infer<typeof GetvolumeSchema>

export const HighShelf1Schema = z
  .object({ gain_db: z.int32() })
  .meta({ examples: [{ gain_db: 0 }] })

export type HighShelf1 = z.infer<typeof HighShelf1Schema>

export const LowShelf1Schema = z.object({ gain_db: z.int32() }).meta({ examples: [{ gain_db: 0 }] })

export type LowShelf1 = z.infer<typeof LowShelf1Schema>

export const NightModesettingsRequestSchema = z
  .object({
    demo_to_user: z.boolean(),
    do_not_disturb: z.boolean(),
    enabled: z.boolean(),
    led_brightness: z.number(),
    volume: z.number(),
    windows: z.array(WindowSchema),
  })
  .meta({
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
  })

export type NightModesettingsRequest = z.infer<typeof NightModesettingsRequestSchema>

export const OptIn1Schema = z
  .object({
    opencast: z.boolean(),
    preview_channel: z.boolean(),
    remote_ducking: z.boolean(),
    stats: z.boolean(),
  })
  .meta({
    examples: [{ opencast: true, preview_channel: true, remote_ducking: true, stats: true }],
  })

export type OptIn1 = z.infer<typeof OptIn1Schema>

export const PairwithSpeakerRequestSchema = z
  .object({ connect: z.boolean(), mac_address: z.string(), profile: z.int32() })
  .meta({ examples: [{ connect: true, mac_address: '54:13:79:49:19:22', profile: 2 }] })

export type PairwithSpeakerRequest = z.infer<typeof PairwithSpeakerRequestSchema>

export const RebootandFactoryResetRequestSchema = z
  .object({ params: z.string() })
  .meta({ examples: [{ params: 'now' }] })

export type RebootandFactoryResetRequest = z.infer<typeof RebootandFactoryResetRequestSchema>

export const ScanfordevicesRequestSchema = z
  .object({ clear_results: z.boolean(), enable: z.boolean(), timeout: z.int32() })
  .meta({ examples: [{ clear_results: true, enable: true, timeout: 60 }] })

export type ScanfordevicesRequest = z.infer<typeof ScanfordevicesRequestSchema>

export const SetEqualizerValuesRequestSchema = z
  .object({ high_shelf: HighShelf1Schema, low_shelf: LowShelf1Schema })
  .meta({ examples: [{ high_shelf: { gain_db: 0 }, low_shelf: { gain_db: 0 } }] })

export type SetEqualizerValuesRequest = z.infer<typeof SetEqualizerValuesRequestSchema>

export const Settings1Schema = z
  .object({ control_notifications: z.int32() })
  .meta({ examples: [{ control_notifications: 2 }] })

export type Settings1 = z.infer<typeof Settings1Schema>

export const SetEurekaInfoRequestSchema = z
  .object({ name: z.string(), opt_in: OptIn1Schema, settings: Settings1Schema })
  .meta({
    examples: [
      {
        name: 'Living Room',
        opt_in: { opencast: true, preview_channel: true, remote_ducking: true, stats: true },
        settings: { control_notifications: 2 },
      },
    ],
  })

export type SetEurekaInfoRequest = z.infer<typeof SetEurekaInfoRequestSchema>

export const TestInternetDownloadSpeedRequestSchema = z
  .object({ url: z.string() })
  .meta({ examples: [{ url: 'https://storage.googleapis.com/reliability-speedtest/random.txt' }] })

export type TestInternetDownloadSpeedRequest = z.infer<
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
  header: z.object({ 'content-type': z.string().meta({ examples: ['application/json'] }) }),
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

export const getBluetoothGetBondedHandler = defineHandler({ response: z.array(Example111Schema) })

export const postBluetoothScanHandler = defineHandler({ json: ScanfordevicesRequestSchema })

export const getBluetoothScanResultsHandler = defineHandler({ response: z.array(Example112Schema) })

export const getBluetoothStatusHandler = defineHandler({ response: Example110Schema })

export const getConfiguredNetworksHandler = defineHandler({ response: z.array(Example113Schema) })

export const postConnectWifiHandler = defineHandler({ json: ConnecttoWiFiNetworkRequestSchema })

export const getEurekaInfoHandler = defineHandler({
  query: z.object({
    params: z
      .string()
      .meta({
        examples: [
          'version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh',
        ],
      }),
    options: z.string().meta({ examples: ['detail,sign'] }),
    nonce: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1234512345] }),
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

export const getScanResultsHandler = defineHandler({ response: z.array(Example114Schema) })

export const postScanWifiHandler = defineHandler({})

export const postSetEurekaInfoHandler = defineHandler({ json: SetEurekaInfoRequestSchema })

export const getSupportedLocalesHandler = defineHandler({ response: z.array(Example15Schema) })

export const getSupportedTimezonesHandler = defineHandler({ response: z.array(Example14Schema) })

export const postTestInternetDownloadSpeedHandler = defineHandler({
  json: TestInternetDownloadSpeedRequestSchema,
  response: Example16Schema,
})

export const postUserEqSetEqualizerHandler = defineHandler({
  json: SetEqualizerValuesRequestSchema,
})
