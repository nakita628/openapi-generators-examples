import { t } from 'elysia'

export const XResultCountHeaderSchema = t.Integer({ maximum: 9007199254740991 })

export const XExportModuleUsedHeaderSchema = t.UnionEnum(
  [
    'json',
    'xml',
    'csv',
    'text',
    'download',
    'stix',
    'stix2',
    'stix-json',
    'attack',
    'attack-sightings',
    'cache',
    'count',
    'hashes',
    'netfilter',
    'opendata',
    'openioc',
    'rpz',
    'snort',
    'suricata',
    'yara',
    'yara-json',
  ],
  { default: undefined },
)

export const XResponseFormatHeaderSchema = t.UnionEnum(
  [
    'json',
    'xml',
    'csv',
    'text',
    'download',
    'stix',
    'stix2',
    'stix-json',
    'attack',
    'attack-sightings',
    'cache',
    'count',
    'hashes',
    'netfilter',
    'opendata',
    'openioc',
    'rpz',
    'snort',
    'suricata',
    'yara',
    'yara-json',
  ],
  { default: undefined },
)
