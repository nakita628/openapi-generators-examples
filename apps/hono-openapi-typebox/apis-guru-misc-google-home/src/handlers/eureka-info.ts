import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { Example1Schema } from '../components'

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

export const eurekaInfoHandler = new Hono().get(
  '/eureka_info',
  describeRoute({
    deprecated: false,
    description:
      'This gives most of the device info. The GET parameter `param` is a comma separated list of json keys to fetch. Currently, these params are known: `version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh`\n\nNested items can also be filtered using the dot notation. Example: `audio.digital`\n\nThe `options` GET parameter is always set to `detail` or `detail,sign`. `sign` signs the `nonce` and returns some value.\n\nThe `nonce` GET parameter is an integer value signed with needed (see `option` parameter above).',
    operationId: 'EurekaInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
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
                  {
                    depth: 32,
                    height: 55,
                    mimetype: 'image/png',
                    url: '/setup/icon.png',
                    width: 98,
                  },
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
                certificate:
                  '-----BEGIN CERTIFICATE-----\nMIID...Oeb0\n-----END CERTIFICATE-----\n',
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
            schema: resolver(toStandardSchemaV1(Example1Schema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Eureka Info',
    tags: ['Device Info'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        params: Type.String({
          examples: [
            'version,audio,name,build_info,detail,device_info,net,wifi,setup,settings,opt_in,opencast,multizone,proxy,night_mode_params,user_eq,room_equalizer,sign,aogh,ultrasound,mesh',
          ],
        }),
        options: Type.String({ examples: ['detail,sign'] }),
        nonce: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
