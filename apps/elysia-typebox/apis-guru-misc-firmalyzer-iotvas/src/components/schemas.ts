import { t } from 'elysia'

export const ConfigIssueSchema = t.Object(
  {
    config_file: t.Optional(t.String({ title: 'Vulnerable configuration file name' })),
    issues: t.Optional(
      t.Union([t.Array(t.String(), { title: 'List of detected issues' }), t.Null()]),
    ),
    service_name: t.Optional(
      t.Union([t.String({ title: 'Affected network service name' }), t.Null()]),
    ),
    suggestions: t.Optional(
      t.Union([t.Array(t.String(), { title: 'List of suggestions to fix the issues' }), t.Null()]),
    ),
  },
  { title: 'ConfigIssue' },
)

export const CryptoKeySchema = t.Object(
  {
    algorithm: t.Optional(
      t.Union([t.String({ title: 'Crypto algorithm name of the key' }), t.Null()]),
    ),
    bits: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, title: 'Key length in bits' }), t.Null()]),
    ),
    file_hash: t.Optional(t.String({ title: 'SHA2 hash of the crypto key file' })),
    file_name: t.Optional(t.String({ title: 'Crypto key file name' })),
    pem_type: t.Optional(
      t.Union([t.String({ title: 'Key type, e.g., RSAPrivateKey, ECPublicKey, etc' }), t.Null()]),
    ),
  },
  { title: 'CryptoKey' },
)

export const DefaultAccountSchema = t.Object(
  {
    gid: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, title: 'Group id of the account' }),
        t.Null(),
      ]),
    ),
    hash_algorithm: t.Optional(
      t.Union([
        t.String({ title: "Hash algorithm, '0': DES, '1': '5': SHA2, '2a': Blowfish" }),
        t.Null(),
      ]),
    ),
    home_dir: t.Optional(
      t.Union([t.String({ title: 'Path to the home folder of the account' }), t.Null()]),
    ),
    name: t.Optional(t.String({ title: 'OS account name' })),
    pwd_hash: t.Optional(t.Union([t.String({ title: 'Password hash of the account' }), t.Null()])),
    shell: t.Optional(
      t.Union([t.String({ title: 'Path to the shell binary of the account' }), t.Null()]),
    ),
    uid: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, title: '*nix user id of the account' }),
        t.Null(),
      ]),
    ),
  },
  { title: 'DefaultAccount' },
)

export const DeviceFeaturesSchema = t.Object(
  {
    ftp_banner: t.Optional(
      t.String({ title: 'FTP service banner(excluding status code, eg. 220)', default: '' }),
    ),
    hostname: t.Optional(t.String({ title: 'Device hostname', default: '' })),
    http_response: t.Optional(t.String({ title: 'Raw response of the http service', default: '' })),
    https_response: t.Optional(
      t.String({ title: 'Raw response of the https service', default: '' }),
    ),
    nic_mac: t.Optional(
      t.String({
        title: 'MAC address of the device network interface in dash or dot separated format',
        default: '',
      }),
    ),
    snmp_sysdescr: t.Optional(
      t.String({ title: 'sysDescr OID string of the SNMP service', default: '' }),
    ),
    snmp_sysoid: t.Optional(
      t.String({ title: 'sysObjectID OID string of the SNMP service', default: '' }),
    ),
    telnet_banner: t.Optional(t.String({ title: 'Telnet service banner', default: '' })),
    upnp_response: t.Optional(t.String({ title: 'UPnP service response', default: '' })),
  },
  {
    example: {
      ftp_banner: 'AXIS P3346 Fixed Dome Network Camera 5.20 (2017) ready.',
      hostname: '',
      http_response: '',
      https_response: '',
      nic_mac: '',
      snmp_sysdescr: '',
      snmp_sysoid: '',
      telnet_banner: '',
      upnp_response: '',
    },
    title: 'DeviceFeatures',
  },
)

export const VulnerabilitySchema = t.Object(
  {
    cve_id: t.Optional(t.String({ title: 'CVE ID of the vulnerability' })),
    cvss: t.Optional(t.Number({ title: 'CVSS v3 score of the vulnerability' })),
  },
  { title: 'Vulnerability' },
)

export const FirmwareInfoSchema = t.Object(
  {
    download_url: t.Optional(
      t.Union([
        t.String({ title: "Download url of the firmware file on vendor's site" }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ title: 'Title of the firmware file published by the device vendor' }),
        t.Null(),
      ]),
    ),
    release_date: t.Optional(
      t.Union([t.String({ title: 'Release date of the firmware file' }), t.Null()]),
    ),
    sha2: t.Optional(t.Union([t.String({ title: 'Firmware file SHA2 hash' }), t.Null()])),
    version: t.Optional(
      t.Union([t.String({ title: 'Published firmware file version' }), t.Null()]),
    ),
  },
  { title: 'FirmwareInfo' },
)

export const DeviceInfoSchema = t.Object(
  {
    cve_list: t.Optional(
      t.Union([
        t.Array(VulnerabilitySchema, { title: 'List of CVEs for the specified firmware version' }),
        t.Null(),
      ]),
    ),
    device_type: t.Optional(
      t.Union([t.String({ title: 'Device type,e.g., IP camera, etc' }), t.Null()]),
    ),
    firmware_info: t.Optional(t.Union([FirmwareInfoSchema, t.Null()])),
    firmware_version: t.Optional(
      t.Union([t.String({ title: 'Device firmware version' }), t.Null()]),
    ),
    is_discontinued: t.Optional(
      t.Union([t.Boolean({ title: 'Device discontinued/retired indicator' }), t.Null()]),
    ),
    latest_firmware_info: t.Optional(t.Union([FirmwareInfoSchema, t.Null()])),
    manufacturer: t.Optional(t.Union([t.String({ title: 'Device manufacturer name' }), t.Null()])),
    model_name: t.Optional(t.Union([t.String({ title: 'Device model name' }), t.Null()])),
  },
  { title: 'DeviceInfo' },
)

export const PublicKeySchema = t.Object(
  {
    algorithm: t.Optional(t.String({ title: 'Crypto algorithm name' })),
    bits: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, title: 'key length in bits' }), t.Null()]),
    ),
  },
  { title: 'PublicKey' },
)

export const ExpiredCertSchema = t.Object(
  {
    file_hash: t.Optional(t.String({ title: 'SHA2 hash of the certificate file' })),
    file_name: t.Optional(t.String({ title: 'Certificate file name' })),
    public_key: t.Optional(t.Union([PublicKeySchema, t.Null()])),
    subject_name: t.Optional(t.Union([t.String({ title: 'Certificate subject name' }), t.Null()])),
    thumb_print: t.Optional(t.Union([t.String({ title: 'Certificate fingerprint' }), t.Null()])),
    valid_from: t.Optional(
      t.Union([t.String({ title: 'Certificate validity start date' }), t.Null()]),
    ),
    valid_to: t.Optional(t.Union([t.String({ title: 'Certificate expiry date' }), t.Null()])),
  },
  { title: 'ExpiredCert' },
)

export const RiskSummarySchema = t.Object(
  {
    client_tools_risk: t.Optional(
      t.String({ title: 'Risk level of client tools such as busybox' }),
    ),
    crypto_risk: t.Optional(t.String({ title: 'Crypto libraries risk level' })),
    kernel_risk: t.Optional(t.String({ title: 'Kernel risk level' })),
    net_services_risk: t.Optional(
      t.String({
        title:
          "Qualitative risk level of device network services in the scale of 'Critical' to 'None'",
      }),
    ),
  },
  { title: 'RiskSummary' },
)

export const VulnerableComponentSchema = t.Object(
  {
    category: t.Optional(
      t.String({ title: "Component category: 'UPnP Server', 'Web Server', etc" }),
    ),
    cvss_max: t.Optional(t.Number({ title: 'Maximum CVSS score of the detected vulnerabilities' })),
    name: t.Optional(t.String({ title: 'Vulnerable component name, e.g., upnp, busybox, etc' })),
    version: t.Optional(t.String({ title: 'Vulnerable component version' })),
    vulnerabilities: t.Optional(
      t.Array(VulnerabilitySchema, { title: 'List of component vulnerabilities' }),
    ),
  },
  { title: 'VulnerableComponent' },
)

export const FirmwareRiskSchema = t.Object(
  {
    risk_summary: t.Optional(RiskSummarySchema),
    vulnerable_components: t.Optional(
      t.Array(VulnerableComponentSchema, { title: 'Details of vulnerable firmware components' }),
    ),
  },
  { title: 'FirmwareRisk' },
)

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.String(), { title: 'Location' }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const WeakCertSchema = t.Object(
  {
    file_hash: t.Optional(t.String({ title: 'SHA2 hash of the certificate file' })),
    file_name: t.Optional(t.String({ title: 'Certificate file name' })),
    sign_algorithm: t.Optional(
      t.Union([t.String({ title: 'Ceritifcate signing algorithm name, e.g., sha1' }), t.Null()]),
    ),
    subject_name: t.Optional(t.Union([t.String({ title: 'Certificate subject name' }), t.Null()])),
    thumb_print: t.Optional(t.Union([t.String({ title: 'Certificate fingerprint' }), t.Null()])),
    valid_from: t.Optional(
      t.Union([t.String({ title: 'Certificate validity start date' }), t.Null()]),
    ),
    valid_to: t.Optional(t.Union([t.String({ title: 'Certificate expiry date' }), t.Null()])),
  },
  { title: 'WeakCert' },
)
