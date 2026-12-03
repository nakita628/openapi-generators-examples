import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const devicesHandler = new Hono()
  .get(
    '/devices/:serial',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The name of a device' }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The list of tags of a device' }),
          ),
          lat: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The latitude of a device' }),
          ),
          lng: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The longitude of a device' }),
          ),
          address: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The address of a device' }),
          ),
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The notes for the device. String. Limited to 255 characters.',
            }),
          ),
          moveMapMarker: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
            }),
          ),
          switchProfileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The ID of a switch template to bind to the device (for available switch templates, see the 'Switch Templates' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch template, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
            }),
          ),
          floorPlanId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The floor plan to associate to this device. null disassociates the device from the floorplan.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              name: 'My AP',
              tags: [' recently-added '],
              lat: 37.4180951010362,
              lng: -122.098531723022,
              address: '1600 Pennsylvania Ave',
              notes: "My AP's note",
              moveMapMarker: true,
              switchProfileId: '1234',
              floorPlanId: 'g_2176982374',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/dhcp/subnets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/appliance/interfaces/ports/update',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          interface: Schema.optionalKey(
            Schema.Struct({
              slot: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'The slot number for the port',
                }),
              ),
              subslot: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'The subslot number for the port',
                }),
              ),
              number: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The leaf port number',
                }),
              ),
            }).annotate({ description: 'The interface tuple used to identify the port' }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates whether the port is enabled' }),
          ),
          personality: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.Literals(['lan', 'wan']).annotate({
                description: "The type of interface, 'wan' or 'lan', the port is configured as",
              }),
              layer: Schema.optionalKey(
                Schema.Struct({
                  mode: Schema.optionalKey(
                    Schema.Literals([2, 3]).annotate({
                      description: 'The layer at which the port operates',
                    }),
                  ),
                }).annotate({ description: "Describes the port's layer configurability" }),
              ),
            }).annotate({ description: "Describes the port's configurability" }),
          ),
          uplink: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.NullOr(Schema.Literals(['cellular', 'ethernet'])).annotate({
                  description: 'Describes the uplink device',
                }),
              ),
            }).annotate({ description: "The port's settings when in WAN mode" }),
          ),
          downlink: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.Literals(['access', 'trunk']).annotate({
                  description: "Indicates whether the port is in 'trunk' or 'access' mode",
                }),
              ),
              sgt: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Adaptive policy group ID that all traffic originating from this port is assigned to',
                    }),
                  ),
                }).annotate({ description: 'Security Group Tag settings for this port' }),
              ),
              access: Schema.optionalKey(
                Schema.Struct({
                  vlan: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                    }),
                  ),
                  policy: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Literals([
                            '802.1X',
                            'MAC RADIUS',
                            'access-manager',
                            'hybrid',
                            'open',
                          ]),
                        ).annotate({
                          description:
                            "The access policy that will be enforced by the 'access' VLAN",
                        }),
                      ),
                    }).annotate({ description: 'The access policy settings for this port' }),
                  ),
                }).annotate({ description: "The port's settings when in 'access' mode" }),
              ),
              trunk: Schema.optionalKey(
                Schema.Struct({
                  nativeVlan: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                    }),
                  ),
                  allowedVlans: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                    }),
                  ),
                  sgt: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Indicates whether the trunk port is Peer SGT capable',
                        }),
                      ),
                    }).annotate({ description: 'Security Group Tag settings for this trunk port' }),
                  ),
                }).annotate({ description: "The port's settings when in 'trunk' mode" }),
              ),
            }).annotate({ description: "The port's VLAN settings when in LAN mode" }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                }),
              ),
            }).annotate({ description: "The optional LAN port's profile which it inherits from" }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              interface: { slot: 1, subslot: 2, number: 3 },
              enabled: true,
              personality: { mode: 'wan', layer: { mode: 3 } },
              uplink: { type: 'ethernet' },
              downlink: {
                mode: 'access',
                sgt: { id: '1234' },
                access: { vlan: '1', policy: { type: '802.1X' } },
                trunk: {
                  nativeVlan: '2',
                  allowedVlans: ['2', '3', '4', '5'],
                  sgt: { enabled: false },
                },
              },
              profile: { id: '99' },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/interfaces/ports/:number',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, number: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates whether the port is enabled' }),
          ),
          personality: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.Literals(['lan', 'wan']).annotate({
                description: "The type of interface, 'wan' or 'lan', the port is configured as",
              }),
              layer: Schema.optionalKey(
                Schema.Struct({
                  mode: Schema.optionalKey(
                    Schema.Literals([2, 3]).annotate({
                      description: 'The layer at which the port operates',
                    }),
                  ),
                }).annotate({ description: "Describes the port's layer configurability" }),
              ),
            }).annotate({ description: "Describes the port's configurability" }),
          ),
          uplink: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.NullOr(Schema.Literals(['cellular', 'ethernet'])).annotate({
                  description: 'Describes the uplink device',
                }),
              ),
            }).annotate({ description: "The port's settings when in WAN mode" }),
          ),
          downlink: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.Literals(['access', 'trunk']).annotate({
                  description: "Indicates whether the port is in 'trunk' or 'access' mode",
                }),
              ),
              sgt: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Adaptive policy group ID that all traffic originating from this port is assigned to',
                    }),
                  ),
                }).annotate({ description: 'Security Group Tag settings for this port' }),
              ),
              access: Schema.optionalKey(
                Schema.Struct({
                  vlan: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                    }),
                  ),
                  policy: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Literals([
                            '802.1X',
                            'MAC RADIUS',
                            'access-manager',
                            'hybrid',
                            'open',
                          ]),
                        ).annotate({
                          description:
                            "The access policy that will be enforced by the 'access' VLAN",
                        }),
                      ),
                    }).annotate({ description: 'The access policy settings for this port' }),
                  ),
                }).annotate({ description: "The port's settings when in 'access' mode" }),
              ),
              trunk: Schema.optionalKey(
                Schema.Struct({
                  nativeVlan: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                    }),
                  ),
                  allowedVlans: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                    }),
                  ),
                  sgt: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Indicates whether the trunk port is Peer SGT capable',
                        }),
                      ),
                    }).annotate({ description: 'Security Group Tag settings for this trunk port' }),
                  ),
                }).annotate({ description: "The port's settings when in 'trunk' mode" }),
              ),
            }).annotate({ description: "The port's VLAN settings when in LAN mode" }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                }),
              ),
            }).annotate({ description: "The optional LAN port's profile which it inherits from" }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              enabled: true,
              personality: { mode: 'wan', layer: { mode: 3 } },
              uplink: { type: 'ethernet' },
              downlink: {
                mode: 'access',
                sgt: { id: '1234' },
                access: { vlan: '1', policy: { type: '802.1X' } },
                trunk: {
                  nativeVlan: '2',
                  allowedVlans: ['2', '3', '4', '5'],
                  sgt: { enabled: false },
                },
              },
              profile: { id: '99' },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/performance',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(1800),
                Schema.isLessThanOrEqualTo(1209600),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/prefixes/delegated',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/prefixes/delegated/vlanAssignments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/radio/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/radio/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rfProfileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
            }),
          ),
          twoFourGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
                ).annotate({
                  description:
                    "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 2.4 GHz.' }),
          ),
          fiveGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Literals([
                    36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132,
                    136, 140, 144, 149, 153, 157, 161, 165, 169, 173, 177,
                  ]),
                ).annotate({
                  description:
                    "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
                }),
              ),
              channelWidth: Schema.optionalKey(
                Schema.NullOr(Schema.Literals([0, 20, 40, 80, 160])).annotate({
                  description:
                    "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 5 GHz.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              rfProfileId: '1234',
              twoFourGhzSettings: { channel: 11, targetPower: 21 },
              fiveGhzSettings: { channel: 149, channelWidth: 20, targetPower: 15 },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/appliance/uplinks/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/appliance/uplinks/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          interfaces: Schema.StructWithRest(
            Schema.Struct({
              wan1: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Enable or disable the interface.' }),
                  ),
                  vlanTagging: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether VLAN tagging is enabled.',
                        }),
                      ),
                      vlanId: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The ID of the VLAN to use for VLAN tagging.',
                        }),
                      ),
                    }).annotate({ description: 'VLAN tagging settings.' }),
                  ),
                  svis: Schema.optionalKey(
                    Schema.Struct({
                      ipv4: Schema.optionalKey(
                        Schema.Struct({
                          assignmentMode: Schema.optionalKey(
                            Schema.Literals(['dynamic', 'static']).annotate({
                              description:
                                'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                            }),
                          ),
                          address: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'IP address and subnet mask when in static mode.',
                            }),
                          ),
                          gateway: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Gateway IP address when in static mode.',
                            }),
                          ),
                          nameservers: Schema.optionalKey(
                            Schema.Struct({
                              addresses: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                                }),
                              ),
                            }).annotate({ description: 'The nameserver settings for this SVI.' }),
                          ),
                        }).annotate({ description: 'IPv4 settings for static/dynamic mode.' }),
                      ),
                      ipv6: Schema.optionalKey(
                        Schema.Struct({
                          assignmentMode: Schema.optionalKey(
                            Schema.Literals(['dynamic', 'static']).annotate({
                              description:
                                'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                            }),
                          ),
                          address: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                            }),
                          ),
                          gateway: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Static gateway that will override the one received by autoconf.',
                            }),
                          ),
                          nameservers: Schema.optionalKey(
                            Schema.Struct({
                              addresses: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                }),
                              ),
                            }).annotate({ description: 'The nameserver settings for this SVI.' }),
                          ),
                        }).annotate({ description: 'IPv6 settings for static/dynamic mode.' }),
                      ),
                    }).annotate({ description: 'SVI settings by protocol.' }),
                  ),
                  pppoe: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({ description: 'Whether PPPoE is enabled.' }),
                      ),
                      authentication: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether PPPoE authentication is enabled.',
                            }),
                          ),
                          username: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Username for PPPoE authentication.',
                            }),
                          ),
                          password: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Password for PPPoE authentication. This parameter is not returned.',
                            }),
                          ),
                        }).annotate({ description: 'Settings for PPPoE Authentication.' }),
                      ),
                    }).annotate({ description: 'Configuration options for PPPoE.' }),
                  ),
                  transition: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                        }),
                      ),
                      mode: Schema.optionalKey(
                        Schema.Literals(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']).annotate({
                          description:
                            'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                        }),
                      ),
                      authentication: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether IPoE transition  authentication is enabled.',
                            }),
                          ),
                          username: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Username for IPoE transition authentication.',
                            }),
                          ),
                          password: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Password for IPoE transition authentication. This parameter is not returned.',
                            }),
                          ),
                        }).annotate({
                          description: 'Settings for IPoE transition Authentication.',
                        }),
                      ),
                      ipv4: Schema.optionalKey(
                        Schema.Struct({
                          local: Schema.optionalKey(
                            Schema.Struct({
                              address: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description:
                                    'Static IPv4 information used for host origination and NAT44 translation',
                                }),
                              ),
                            }).annotate({
                              description: 'Static IPv4 settings for the IPoE transition.',
                            }),
                          ),
                        }).annotate({
                          description: 'IPv4 specific settings for the IPoE transition.',
                        }),
                      ),
                      ipv6: Schema.optionalKey(
                        Schema.Struct({
                          borderRelay: Schema.optionalKey(
                            Schema.Struct({
                              mode: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Mode selection for the border relay for the IPoE transition.',
                                }),
                              ),
                              address: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description:
                                    'CIDR for the border relay for the IPoE transition authentication.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Settings for the border relay for the  IPoE transition Authentication.',
                            }),
                          ),
                          interfaceId: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description:
                                'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                            }),
                          ),
                        }).annotate({
                          description: 'IPv6 specific settings for the IPoE transition.',
                        }),
                      ),
                      isp: Schema.optionalKey(
                        Schema.Struct({
                          name: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'ISP name for the IPoE transition.',
                            }),
                          ),
                        }).annotate({ description: 'ISP selection for the  IPoE transition.' }),
                      ),
                      map: Schema.optionalKey(
                        Schema.Struct({
                          rules: Schema.optionalKey(
                            Schema.Struct({
                              source: Schema.optionalKey(
                                Schema.NullOr(
                                  Schema.Literals(['DHCPv6', 'HTTPS', 'manual']),
                                ).annotate({
                                  description:
                                    'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                                }),
                              ),
                              entries: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    ipv6: Schema.Struct({
                                      prefix: Schema.Struct({
                                        address: Schema.String.annotate({
                                          description:
                                            'IPv6 network address used by the MAP rule, without the prefix length.',
                                        }),
                                        length: Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(128),
                                        ).annotate({ description: 'IPv6 prefix length (0-128).' }),
                                      }).annotate({
                                        description: 'IPv6 prefix used by the MAP rule.',
                                      }),
                                    }).annotate({
                                      description: 'IPv6 settings used by the MAP rule.',
                                    }),
                                    ipv4: Schema.Struct({
                                      prefix: Schema.Struct({
                                        address: Schema.String.annotate({
                                          description:
                                            'IPv4 network address used by the MAP rule, without the prefix length.',
                                        }),
                                        length: Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(32),
                                        ).annotate({ description: 'IPv4 prefix length (0-32).' }),
                                      }).annotate({
                                        description: 'IPv4 prefix used by the MAP rule.',
                                      }),
                                    }).annotate({
                                      description: 'IPv4 settings used by the MAP rule.',
                                    }),
                                    borderRelay: Schema.Struct({
                                      address: Schema.optionalKey(
                                        Schema.NullOr(Schema.String).annotate({
                                          description: 'IPv6 border relay address for MAP-E.',
                                        }),
                                      ),
                                      prefix: Schema.optionalKey(
                                        Schema.NullOr(Schema.String).annotate({
                                          description:
                                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                        }),
                                      ),
                                    }).annotate({
                                      description: 'MAP border relay address or prefix.',
                                    }),
                                    eaBitLength: Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(0),
                                      Schema.isLessThanOrEqualTo(48),
                                    ).annotate({
                                      description: 'Embedded address bit length (0-48).',
                                    }),
                                    psIdOffset: Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(0),
                                      Schema.isLessThanOrEqualTo(15),
                                    ).annotate({ description: 'PSID offset (0-15).' }),
                                  }),
                                )
                                  .check(Schema.isMaxLength(1))
                                  .annotate({
                                    description:
                                      'Manual MAP rules. At most one entry is supported.',
                                  }),
                              ),
                            }).annotate({
                              description: 'MAP rule source and manual rule entries.',
                            }),
                          ),
                          draft: Schema.optionalKey(
                            Schema.Struct({
                              enabled: Schema.optionalKey(
                                Schema.NullOr(Schema.Boolean).annotate({
                                  description:
                                    'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                                }),
                              ),
                            }).annotate({ description: 'MAP-E draft mode.' }),
                          ),
                        }).annotate({
                          description: 'MAP-E/MAP-T settings for the IPoE transition.',
                        }),
                      ),
                    }).annotate({
                      description: 'Configuration options for IPoE transition IPv4 to IPv6.',
                    }),
                  ),
                }).annotate({ description: 'WAN 1 settings.' }),
              ),
              wan2: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Enable or disable the interface.' }),
                  ),
                  vlanTagging: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether VLAN tagging is enabled.',
                        }),
                      ),
                      vlanId: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The ID of the VLAN to use for VLAN tagging.',
                        }),
                      ),
                    }).annotate({ description: 'VLAN tagging settings.' }),
                  ),
                  svis: Schema.optionalKey(
                    Schema.Struct({
                      ipv4: Schema.optionalKey(
                        Schema.Struct({
                          assignmentMode: Schema.optionalKey(
                            Schema.Literals(['dynamic', 'static']).annotate({
                              description:
                                'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                            }),
                          ),
                          address: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'IP address and subnet mask when in static mode.',
                            }),
                          ),
                          gateway: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Gateway IP address when in static mode.',
                            }),
                          ),
                          nameservers: Schema.optionalKey(
                            Schema.Struct({
                              addresses: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                                }),
                              ),
                            }).annotate({ description: 'The nameserver settings for this SVI.' }),
                          ),
                        }).annotate({ description: 'IPv4 settings for static/dynamic mode.' }),
                      ),
                      ipv6: Schema.optionalKey(
                        Schema.Struct({
                          assignmentMode: Schema.optionalKey(
                            Schema.Literals(['dynamic', 'static']).annotate({
                              description:
                                'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                            }),
                          ),
                          address: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                            }),
                          ),
                          gateway: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Static gateway that will override the one received by autoconf.',
                            }),
                          ),
                          nameservers: Schema.optionalKey(
                            Schema.Struct({
                              addresses: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                }),
                              ),
                            }).annotate({ description: 'The nameserver settings for this SVI.' }),
                          ),
                        }).annotate({ description: 'IPv6 settings for static/dynamic mode.' }),
                      ),
                    }).annotate({ description: 'SVI settings by protocol.' }),
                  ),
                  pppoe: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({ description: 'Whether PPPoE is enabled.' }),
                      ),
                      authentication: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether PPPoE authentication is enabled.',
                            }),
                          ),
                          username: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Username for PPPoE authentication.',
                            }),
                          ),
                          password: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Password for PPPoE authentication. This parameter is not returned.',
                            }),
                          ),
                        }).annotate({ description: 'Settings for PPPoE Authentication.' }),
                      ),
                    }).annotate({ description: 'Configuration options for PPPoE.' }),
                  ),
                  transition: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.',
                        }),
                      ),
                      mode: Schema.optionalKey(
                        Schema.Literals(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']).annotate({
                          description:
                            'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                        }),
                      ),
                      authentication: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether IPoE transition  authentication is enabled.',
                            }),
                          ),
                          username: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Username for IPoE transition authentication.',
                            }),
                          ),
                          password: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Password for IPoE transition authentication. This parameter is not returned.',
                            }),
                          ),
                        }).annotate({
                          description: 'Settings for IPoE transition Authentication.',
                        }),
                      ),
                      ipv4: Schema.optionalKey(
                        Schema.Struct({
                          local: Schema.optionalKey(
                            Schema.Struct({
                              address: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description:
                                    'Static IPv4 information used for host origination and NAT44 translation',
                                }),
                              ),
                            }).annotate({
                              description: 'Static IPv4 settings for the IPoE transition.',
                            }),
                          ),
                        }).annotate({
                          description: 'IPv4 specific settings for the IPoE transition.',
                        }),
                      ),
                      ipv6: Schema.optionalKey(
                        Schema.Struct({
                          borderRelay: Schema.optionalKey(
                            Schema.Struct({
                              mode: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Mode selection for the border relay for the IPoE transition.',
                                }),
                              ),
                              address: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description:
                                    'CIDR for the border relay for the IPoE transition authentication.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Settings for the border relay for the  IPoE transition Authentication.',
                            }),
                          ),
                          interfaceId: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description:
                                'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                            }),
                          ),
                        }).annotate({
                          description: 'IPv6 specific settings for the IPoE transition.',
                        }),
                      ),
                      isp: Schema.optionalKey(
                        Schema.Struct({
                          name: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'ISP name for the IPoE transition.',
                            }),
                          ),
                        }).annotate({ description: 'ISP selection for the  IPoE transition.' }),
                      ),
                      map: Schema.optionalKey(
                        Schema.Struct({
                          rules: Schema.optionalKey(
                            Schema.Struct({
                              source: Schema.optionalKey(
                                Schema.NullOr(
                                  Schema.Literals(['DHCPv6', 'HTTPS', 'manual']),
                                ).annotate({
                                  description:
                                    'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                                }),
                              ),
                              entries: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    ipv6: Schema.Struct({
                                      prefix: Schema.Struct({
                                        address: Schema.String.annotate({
                                          description:
                                            'IPv6 network address used by the MAP rule, without the prefix length.',
                                        }),
                                        length: Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(128),
                                        ).annotate({ description: 'IPv6 prefix length (0-128).' }),
                                      }).annotate({
                                        description: 'IPv6 prefix used by the MAP rule.',
                                      }),
                                    }).annotate({
                                      description: 'IPv6 settings used by the MAP rule.',
                                    }),
                                    ipv4: Schema.Struct({
                                      prefix: Schema.Struct({
                                        address: Schema.String.annotate({
                                          description:
                                            'IPv4 network address used by the MAP rule, without the prefix length.',
                                        }),
                                        length: Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(0),
                                          Schema.isLessThanOrEqualTo(32),
                                        ).annotate({ description: 'IPv4 prefix length (0-32).' }),
                                      }).annotate({
                                        description: 'IPv4 prefix used by the MAP rule.',
                                      }),
                                    }).annotate({
                                      description: 'IPv4 settings used by the MAP rule.',
                                    }),
                                    borderRelay: Schema.Struct({
                                      address: Schema.optionalKey(
                                        Schema.NullOr(Schema.String).annotate({
                                          description: 'IPv6 border relay address for MAP-E.',
                                        }),
                                      ),
                                      prefix: Schema.optionalKey(
                                        Schema.NullOr(Schema.String).annotate({
                                          description:
                                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                        }),
                                      ),
                                    }).annotate({
                                      description: 'MAP border relay address or prefix.',
                                    }),
                                    eaBitLength: Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(0),
                                      Schema.isLessThanOrEqualTo(48),
                                    ).annotate({
                                      description: 'Embedded address bit length (0-48).',
                                    }),
                                    psIdOffset: Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(0),
                                      Schema.isLessThanOrEqualTo(15),
                                    ).annotate({ description: 'PSID offset (0-15).' }),
                                  }),
                                )
                                  .check(Schema.isMaxLength(1))
                                  .annotate({
                                    description:
                                      'Manual MAP rules. At most one entry is supported.',
                                  }),
                              ),
                            }).annotate({
                              description: 'MAP rule source and manual rule entries.',
                            }),
                          ),
                          draft: Schema.optionalKey(
                            Schema.Struct({
                              enabled: Schema.optionalKey(
                                Schema.NullOr(Schema.Boolean).annotate({
                                  description:
                                    'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                                }),
                              ),
                            }).annotate({ description: 'MAP-E draft mode.' }),
                          ),
                        }).annotate({
                          description: 'MAP-E/MAP-T settings for the IPoE transition.',
                        }),
                      ),
                    }).annotate({
                      description: 'Configuration options for IPoE transition IPv4 to IPv6.',
                    }),
                  ),
                }).annotate({ description: 'WAN 2 settings.' }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['wan1', 'wan2'].includes(key) ||
                    Schema.is(
                      Schema.toEncoded(
                        Schema.Struct({
                          mtu: Schema.optionalKey(
                            Schema.Struct({
                              limit: Schema.NullOr(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1280),
                                  Schema.isLessThanOrEqualTo(1500),
                                ),
                              ).annotate({
                                description:
                                  'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                              }),
                            }).annotate({ description: 'Configuration options for MTU.' }),
                          ),
                        }).annotate({
                          description: 'Settings for an additional wired WAN interface.',
                        }),
                      ),
                    )(value),
                ),
              ),
            )
            .annotate({ description: 'Interface settings.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              interfaces: {
                wan1: {
                  enabled: true,
                  vlanTagging: { enabled: true, vlanId: 1 },
                  svis: {
                    ipv4: {
                      assignmentMode: 'static',
                      address: '9.10.11.10/16',
                      gateway: '13.14.15.16',
                      nameservers: { addresses: ['1.2.3.4'] },
                    },
                    ipv6: {
                      assignmentMode: 'static',
                      address: '1:2:3::4/64',
                      gateway: '1:2:3::5',
                      nameservers: { addresses: ['1001:4860:4860::8888', '1001:4860:4860::8844'] },
                    },
                  },
                  pppoe: {
                    enabled: true,
                    authentication: { enabled: true, username: 'username', password: 'password' },
                  },
                  transition: {
                    enabled: true,
                    mode: 'MAP-E',
                    authentication: { enabled: true, username: '4o6ddns', password: 'password' },
                    ipv4: { local: { address: null } },
                    ipv6: { borderRelay: { mode: 'auto', address: null }, interfaceId: null },
                    isp: { name: 'OCN IPoE' },
                    map: {
                      rules: {
                        source: 'manual',
                        entries: [
                          {
                            ipv6: { prefix: { address: '2001:db8:100::', length: 36 } },
                            ipv4: { prefix: { address: '192.0.2.0', length: 18 } },
                            borderRelay: { address: '2001:db8:ffff::1', prefix: null },
                            eaBitLength: 20,
                            psIdOffset: 6,
                          },
                        ],
                      },
                      draft: { enabled: false },
                    },
                  },
                },
                wan2: {
                  enabled: true,
                  vlanTagging: { enabled: true, vlanId: 1 },
                  svis: {
                    ipv4: {
                      assignmentMode: 'static',
                      address: '9.10.11.10/16',
                      gateway: '13.14.15.16',
                      nameservers: { addresses: ['1.2.3.4'] },
                    },
                    ipv6: {
                      assignmentMode: 'static',
                      address: '1:2:3::4/64',
                      gateway: '1:2:3::5',
                      nameservers: { addresses: ['1001:4860:4860::8888', '1001:4860:4860::8844'] },
                    },
                  },
                  pppoe: {
                    enabled: true,
                    authentication: { enabled: true, username: 'username', password: 'password' },
                  },
                  transition: {
                    enabled: true,
                    mode: 'MAP-E',
                    authentication: { enabled: true, username: '4o6ddns', password: 'password' },
                    ipv4: { local: { address: null } },
                    ipv6: { borderRelay: { mode: 'auto', address: null }, interfaceId: null },
                    isp: { name: 'OCN IPoE' },
                    map: {
                      rules: {
                        source: 'manual',
                        entries: [
                          {
                            ipv6: { prefix: { address: '2001:db8:100::', length: 36 } },
                            ipv4: { prefix: { address: '192.0.2.0', length: 18 } },
                            borderRelay: { address: '2001:db8:ffff::1', prefix: null },
                            eaBitLength: 20,
                            psIdOffset: 6,
                          },
                        ],
                      },
                      draft: { enabled: false },
                    },
                  },
                },
                wan3: { mtu: { limit: 1500 } },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/appliance/vmx/authenticationToken',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/blinkLeds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The duration in seconds. Must be between 5 and 120. Default is 20 seconds',
            }),
          ),
          period: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The period in milliseconds. Must be between 100 and 1000. Default is 160 milliseconds',
            }),
          ),
          duty: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The duty cycle as the percent active. Must be between 10 and 90. Default is 50.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ duration: 20, period: 160, duty: 50 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/live',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/overview',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(604800),
              ),
          ),
          objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/recent',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones/:zoneId/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, zoneId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(50400),
              ),
          ),
          resolution: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/clip',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startTimestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endTimestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          imagerId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/customAnalytics',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/customAnalytics',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable custom analytics' }),
          ),
          artifactId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the custom analytics artifact' }),
          ),
          parameters: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({ description: 'Name of the parameter' }),
                value: Schema.String.annotate({ description: 'Value of the parameter' }),
              }),
            ).annotate({ description: 'Parameters for the custom analytics workload' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              enabled: true,
              artifactId: '1',
              parameters: [{ name: 'detection_threshold', value: '0.5' }],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/camera/generateSnapshot',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
            }),
          ),
          fullframe: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ timestamp: '2021-04-30T15:18:08Z', fullframe: false }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/qualityAndRetention',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/qualityAndRetention',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
            }),
          ),
          motionBasedRetentionEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera.',
            }),
          ),
          audioRecordingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
            }),
          ),
          restrictedBandwidthModeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
            }),
          ),
          quality: Schema.optionalKey(
            Schema.Literals(['Enhanced', 'High', 'Standard', 'Ultra']).annotate({
              description:
                "Quality of the camera. Can be one of 'Standard', 'High', 'Enhanced' or 'Ultra'. Not all qualities are supported by every camera model.",
            }),
          ),
          resolution: Schema.optionalKey(
            Schema.Literals([
              '1080x1080',
              '1280x720',
              '1920x1080',
              '2112x2112',
              '2688x1512',
              '2880x2880',
              '3840x2160',
            ]).annotate({
              description:
                "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080', '2112x2112', '2880x2880', '2688x1512' or '3840x2160'.Not all resolutions are supported by every camera model.",
            }),
          ),
          motionDetectorVersion: Schema.optionalKey(
            Schema.Literals([1, 2]).annotate({
              description:
                'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              profileId: '1234',
              motionBasedRetentionEnabled: false,
              audioRecordingEnabled: false,
              restrictedBandwidthModeEnabled: false,
              quality: 'Standard',
              resolution: '1280x720',
              motionDetectorVersion: 2,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/sense',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/sense',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          senseEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating if sense(license) is enabled(true) or disabled(false) on the camera',
            }),
          ),
          mqttBrokerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the MQTT broker to be enabled on the camera. A value of null will disable MQTT on the camera',
            }),
          ),
          audioDetection: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Boolean indicating if audio detection is enabled(true) or disabled(false) on the camera',
                }),
              ),
            }).annotate({ description: 'The details of the audio detection config.' }),
          ),
          detectionModelId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the object detection model' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              senseEnabled: true,
              mqttBrokerId: '1234',
              audioDetection: { enabled: false },
              detectionModelId: '1234',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/sense/objectDetectionModels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/video/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/video/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalRtspEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean indicating if external rtsp stream is exposed',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ externalRtspEnabled: true }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/videoLink',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/wirelessProfiles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/wirelessProfiles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Struct({
            primary: Schema.NullOr(Schema.String).annotate({
              description: 'The id of the primary wireless profile',
            }),
            secondary: Schema.NullOr(Schema.String).annotate({
              description: 'The id of the secondary wireless profile',
            }),
            backup: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The id of the backup wireless profile',
              }),
            ),
          }).annotate({
            description: 'The ids of the wireless profile to assign to the given camera',
          }),
        }).annotate({
          jsonSchemaExamples: [{ ids: { primary: '3', secondary: '2', backup: '1' } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellular/geolocations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description:
              'Required parameter for the state to update the geolocation settings to (true to enable, false to disable)',
          }),
        }).annotate({ jsonSchemaExamples: [{ enabled: true }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellular/sims',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellular/sims',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sims: Schema.Array(
            Schema.Struct({
              slot: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
                }),
              ),
              isPrimary: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({
                description:
                  "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
              }),
              apns: Schema.Array(
                Schema.Struct({
                  name: Schema.String.annotate({ description: 'APN name.' }),
                  allowedIpTypes: Schema.Array(Schema.String).annotate({
                    description:
                      "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                  }),
                  authentication: Schema.Struct({
                    type: Schema.Literals(['chap', 'none', 'pap'])
                      .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
                      .annotate({ description: 'APN auth type.' }),
                    username: Schema.optionalKey(
                      Schema.String.annotate({ description: 'APN username, if type is set.' }),
                    ),
                    password: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                      }),
                    ),
                  }).annotate({ description: 'APN authentication configurations.' }),
                }),
              ).annotate({
                description: 'APN configurations. If empty, the default APN will be used.',
              }),
              simOrder: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Priority of SIM slot being configured. Use a value between 1 and total number of SIMs available. The value must be unique for each SIM.',
                }),
              ),
            }),
          ).annotate({
            description:
              'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
          }),
          simOrdering: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
            }),
          ),
          simFailover: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Failover to secondary SIM (optional)' }),
              ),
              timeout: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'Failover timeout in seconds (optional)',
                }),
              ),
            }).annotate({ description: 'SIM Failover settings.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              sims: [
                {
                  slot: 'sim1',
                  isPrimary: false,
                  apns: [
                    {
                      name: 'internet',
                      allowedIpTypes: ['ipv4', 'ipv6'],
                      authentication: { type: 'pap', username: 'milesmeraki', password: 'secret' },
                    },
                  ],
                  simOrder: 3,
                },
              ],
              simOrdering: ['sim1', 'sim2', 'sim3'],
              simFailover: { enabled: true, timeout: 300 },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/cellular/uplinks/bands/masks/update',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slot: Schema.Literals(['sim1', 'sim2', 'sim3']).annotate({
            description: 'Required parameter for the SIM slot to update the cellular band mask for',
          }),
          type: Schema.Literals(['5GNSA', '5GSA', 'LTE']).annotate({
            description:
              'Required parameter for the signal type to update the cellular band mask for',
          }),
          masked: Schema.Array(Schema.String).annotate({
            description:
              "Required parameter for the band identifiers to mask for the given SIM slot and signal type. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or use 'all' to mask all bands for that signal type. Maximum 256 bands.",
          }),
        }).annotate({
          jsonSchemaExamples: [{ slot: 'sim1', type: 'LTE', masked: ['2', '12', '30'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/lan',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/lan',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reservedIpRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                start: Schema.String.annotate({
                  description: 'Starting IP included in the reserved range of IPs',
                }),
                end: Schema.String.annotate({
                  description: 'Ending IP included in the reserved range of IPs',
                }),
                comment: Schema.String.annotate({
                  description: 'Comment explaining the reserved IP range',
                }),
              }),
            ).annotate({ description: 'list of all reserved IP ranges for a single MG' }),
          ),
          fixedIpAssignments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'A descriptive name of the assignment' }),
                ),
                ip: Schema.String.annotate({
                  description: 'The IP address you want to assign to a specific server or device',
                }),
                mac: Schema.String.annotate({
                  description:
                    'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                }),
              }),
            ).annotate({ description: 'list of all fixed IP assignments for a single MG' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              reservedIpRanges: [
                { start: '192.168.1.0', end: '192.168.1.1', comment: 'A reserved IP range' },
              ],
              fixedIpAssignments: [
                { name: 'server 1', ip: '192.168.0.10', mac: '0b:00:00:00:00:ac' },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/portForwardingRules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/portForwardingRules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'A descriptive name for the rule' }),
                ),
                lanIp: Schema.String.annotate({
                  description:
                    'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                }),
                publicPort: Schema.String.annotate({
                  description:
                    'A port or port ranges that will be forwarded to the host on the LAN',
                }),
                localPort: Schema.String.annotate({
                  description:
                    'A port or port ranges that will receive the forwarded traffic from the WAN',
                }),
                allowedIps: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                  }),
                ),
                protocol: Schema.String.annotate({ description: 'TCP or UDP' }),
                access: Schema.String.annotate({
                  description:
                    '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                }),
              }),
            ).annotate({ description: 'An array of port forwarding params' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              rules: [
                {
                  name: 'test',
                  lanIp: '172.31.128.5',
                  publicPort: '11-12',
                  localPort: '4',
                  allowedIps: ['10.10.10.10', '10.10.10.11'],
                  protocol: 'tcp',
                  access: 'any',
                },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/certificates/:certificateSerial/revoke',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, certificateSerial: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.optionalKey(
            Schema.Literals([
              'aACompromise',
              'affiliationChanged',
              'cACompromise',
              'certificateHold',
              'cessationOfOperation',
              'keyCompromise',
              'privilegeWithdrawn',
              'removeFromCRL',
              'superseded',
              'unspecified',
            ]).annotate({
              description: 'Revocation reason per RFC 5280; omit to use `unspecified`',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ reason: 'unspecified' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/clients',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/arpTable',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/arpTable/:arpTableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, arpTableId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/cableTest',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ports: Schema.Array(Schema.String).annotate({
            description:
              'A list of ports for which to perform the cable test.  For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
          }),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              ports: ['2', '8'],
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/cableTest/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/leds/blink',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          duration: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The duration in seconds to blink LEDs.',
          }),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              duration: 30,
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/leds/blink/:ledsBlinkId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, ledsBlinkId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/macTable',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mac: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Optional parameter to filter MAC table entries by MAC address. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
            }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              mac: '00:11:22:a0:b1:c2',
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/macTable/:macTableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, macTableId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/multicastRouting',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/multicastRouting/:multicastRoutingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, multicastRoutingId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ping',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.String.annotate({ description: 'FQDN, IPv4 or IPv6 address' }),
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count parameter to pass to ping. [1..5], default 5',
            }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              target: '75.75.75.75',
              count: 2,
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ping/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/pingDevice',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count parameter to pass to ping. [1..5], default 5',
            }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              count: 3,
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/pingDevice/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ports/cycle',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ports: Schema.Array(Schema.String).annotate({
            description:
              'A list of ports to cycle. For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
          }),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              ports: ['2', '8'],
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ports/cycle/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/ports/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/ports/status/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, jobId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/power/usage',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/power/usage/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, jobId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/route/details',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literal('BGP').annotate({
            description:
              "The type of the route provided. The only supported value for now is 'BGP'.",
          }),
          vrf: Schema.Struct({
            name: Schema.String.annotate({ description: 'The name of the route VRF.' }),
          }).annotate({ description: 'The route VRF to inspect.' }),
          destination: Schema.Struct({
            subnet: Schema.String.annotate({
              description: 'The route destination subnet, represented in CIDR format.',
            }),
          }).annotate({ description: 'The destination of the route provided' }),
          nextHop: Schema.Struct({
            address: Schema.String.annotate({
              description: 'The route next-hop represented in regular ip format.',
            }),
          }).annotate({ description: 'The next-hop-IP of the route provided.' }),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              type: 'BGP',
              vrf: { name: 'vrf1' },
              destination: { subnet: '10.130.0.0/24' },
              nextHop: { address: '136.1.1.1' },
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/route/details/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, jobId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/routingTable/lookups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals([
              'BGP',
              'EIGRP',
              'HSRP',
              'IGRP',
              'ISIS',
              'LISP',
              'NAT',
              'ND',
              'NHRP',
              'OMP',
              'OSPF',
              'RIP',
              'default WAN',
              'direct',
              'static',
            ]).annotate({ description: 'The type of route defined' }),
          ),
          destination: Schema.optionalKey(
            Schema.Struct({
              address: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The destination IP address to find a longest prefix match route',
                }),
              ),
              subnet: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The destination subnet in CIDR format to find matching routes',
                }),
              ),
            }).annotate({ description: 'The destination IP or subnet to lookup' }),
          ),
          nextHop: Schema.optionalKey(
            Schema.Struct({
              address: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP address of the next hop' }),
              ),
            }).annotate({ description: 'The next hop to lookup' }),
          ),
          vpn: Schema.optionalKey(
            Schema.Struct({
              peer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The Network ID of the VPN peer' }),
                  ),
                }).annotate({ description: 'The VPN peer to lookup' }),
              ),
            }).annotate({ description: 'VPN related search criteria' }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              names: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
                }),
              ),
            }).annotate({ description: 'Virtual routing and forwarding (VRF) search criteria' }),
          ),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              type: 'static',
              destination: { address: '192.168.0.10', subnet: '192.168.0.0/24' },
              nextHop: { address: '10.10.0.1' },
              vpn: { peer: { id: 'N_12345678' } },
              vrf: { names: ['default'] },
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/routingTable/lookups/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/routingTable/summaries',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/routingTable/summaries/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/throughputTest',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/throughputTest/:throughputTestId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, throughputTestId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/liveTools/wakeOnLan',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vlanId: Schema.Number.check(Schema.isInt()).annotate({
            description: "The target's VLAN (1 to 4094)",
          }),
          mac: Schema.String.annotate({ description: "The target's MAC address" }),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              vlanId: 12,
              mac: '00:11:22:33:44:55',
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/liveTools/wakeOnLan/:wakeOnLanId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, wakeOnLanId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/lldpCdp',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/lossAndLatencyHistory',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          resolution: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          uplink: Schema.optionalKey(Schema.Literals(['cellular', 'wan1', 'wan2', 'wan3', 'wan4'])),
          ip: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/managementInterface',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/managementInterface',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wan1: Schema.optionalKey(
            Schema.Struct({
              wanEnabled: Schema.optionalKey(
                Schema.Literals(['disabled', 'enabled', 'not configured']).annotate({
                  description:
                    "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                }),
              ),
              usingStaticIp: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Configure the interface to have static IP settings or use DHCP.',
                }),
              ),
              staticIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP the device should use on the WAN.' }),
              ),
              staticGatewayIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP of the gateway on the WAN.' }),
              ),
              staticSubnetMask: Schema.optionalKey(
                Schema.String.annotate({ description: 'The subnet mask for the WAN.' }),
              ),
              staticDns: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({ description: 'Up to two DNS IPs.' }),
              ),
              vlan: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                }),
              ),
            }).annotate({ description: 'WAN 1 settings' }),
          ),
          wan2: Schema.optionalKey(
            Schema.Struct({
              wanEnabled: Schema.optionalKey(
                Schema.Literals(['disabled', 'enabled', 'not configured']).annotate({
                  description:
                    "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                }),
              ),
              usingStaticIp: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Configure the interface to have static IP settings or use DHCP.',
                }),
              ),
              staticIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP the device should use on the WAN.' }),
              ),
              staticGatewayIp: Schema.optionalKey(
                Schema.String.annotate({ description: 'The IP of the gateway on the WAN.' }),
              ),
              staticSubnetMask: Schema.optionalKey(
                Schema.String.annotate({ description: 'The subnet mask for the WAN.' }),
              ),
              staticDns: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({ description: 'Up to two DNS IPs.' }),
              ),
              vlan: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                }),
              ),
            }).annotate({ description: 'WAN 2 settings (only for MX devices)' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              wan1: {
                wanEnabled: 'not configured',
                usingStaticIp: true,
                staticIp: '1.2.3.4',
                staticGatewayIp: '1.2.3.1',
                staticSubnetMask: '255.255.255.0',
                staticDns: ['1.2.3.2', '1.2.3.3'],
                vlan: 7,
              },
              wan2: {
                wanEnabled: 'enabled',
                usingStaticIp: false,
                staticIp: '1.2.3.4',
                staticGatewayIp: '1.2.3.1',
                staticSubnetMask: '255.255.255.0',
                staticDns: ['1.2.3.2', '1.2.3.3'],
                vlan: 2,
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/reboot',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/sensor/commands',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          operations: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2592000),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/sensor/commands',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          operation: Schema.Literals([
            'cycleDownstreamPower',
            'disableDownstreamPower',
            'enableDownstreamPower',
            'refreshData',
          ]).annotate({
            description:
              "Operation to run on the sensor. 'enableDownstreamPower', 'disableDownstreamPower', and 'cycleDownstreamPower' turn power on/off to the device that is connected downstream of an MT40 power monitor. 'refreshData' causes an MT15 or MT40 device to upload its latest readings so that they are immediately available in the Dashboard API.",
          }),
        }).annotate({ jsonSchemaExamples: [{ operation: 'disableDownstreamPower' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/sensor/commands/:commandId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, commandId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/sensor/relationships',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/sensor/relationships',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          livestream: Schema.optionalKey(
            Schema.Struct({
              relatedDevices: Schema.Array(
                Schema.Struct({
                  serial: Schema.String.annotate({
                    description: 'The serial of the related device',
                  }),
                }),
              ).annotate({ description: 'An array of the related devices for the role' }),
            }).annotate({
              description:
                "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{}] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/ports/cycle',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ports: Schema.Array(Schema.String).annotate({ description: 'List of switch ports' }),
        }).annotate({
          jsonSchemaExamples: [
            { ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports/statuses',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports/statuses/packets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(86400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/ports/:portId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, portId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/ports/:portId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, portId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The list of tags of the switch port.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The status of the switch port.' }),
          ),
          poeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The PoE status of the switch port.' }),
          ),
          perpetualPoe: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                }),
              ),
            }).annotate({ description: 'Perpetual PoE settings for the switch port.' }),
          ),
          fastPoe: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                }),
              ),
            }).annotate({ description: 'Fast PoE settings for the switch port.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['access', 'dad', 'routed', 'stack', 'svl', 'trunk']).annotate({
              description:
                "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
            }),
          ),
          vlan: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
            }),
          ),
          voiceVlan: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The voice VLAN of the switch port. Only applicable to access ports.',
            }),
          ),
          allowedVlans: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The VLANs allowed on the switch port. Only applicable to trunk ports.',
            }),
          ),
          isolationEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The isolation status of the switch port.' }),
          ),
          rstpEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The rapid spanning tree protocol status.' }),
          ),
          stpGuard: Schema.optionalKey(
            Schema.Literals(['bpdu guard', 'disabled', 'loop guard', 'root guard']).annotate({
              description:
                "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
            }),
          ),
          stpPortFastTrunk: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The state of STP PortFast Trunk on the switch port.',
            }),
          ),
          linkNegotiation: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link speed for the switch port.' }),
          ),
          portScheduleId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the port schedule. A value of null will clear the port schedule.',
            }),
          ),
          udld: Schema.optionalKey(
            Schema.Literals(['Alert only', 'Enforce']).annotate({
              description:
                'The action to take when Unidirectional Link is detected (Alert only, Enforce). Default configuration is Alert only.',
            }),
          ),
          accessPolicyType: Schema.optionalKey(
            Schema.Literals([
              'Custom access policy',
              'MAC allow list',
              'Open',
              'Sticky MAC allow list',
            ]).annotate({
              description:
                "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
            }),
          ),
          accessPolicyNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
            }),
          ),
          macAllowList: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
            }),
          ),
          macWhitelistLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
            }),
          ),
          stickyMacAllowList: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            }),
          ),
          stickyMacAllowListLimit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            }),
          ),
          stormControlEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The storm control status of the switch port.',
            }),
          ),
          adaptivePolicyGroupId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
            }),
          ),
          peerSgtCapable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
            }),
          ),
          flexibleStackingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
            }),
          ),
          daiTrusted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "When enabled, override this port's configuration with a port profile.",
                }),
              ),
              id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "When enabled, the ID of the port profile used to override the port's configuration.",
                }),
              ),
              iname: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'When enabled, the IName of the profile.',
                }),
              ),
            }).annotate({ description: 'Profile attributes' }),
          ),
          dot3az: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'The Energy Efficient Ethernet status of the switch port.',
                }),
              ),
            }).annotate({ description: 'dot3az settings for the port' }),
          ),
          highSpeed: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the high-speed logical port is enabled.',
                }),
              ),
            }).annotate({
              description: 'High speed port enablement settings for a high-speed logical port.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              name: 'My switch port',
              tags: ['tag1', 'tag2'],
              enabled: true,
              poeEnabled: true,
              perpetualPoe: { enabled: true },
              fastPoe: { enabled: true },
              type: 'access',
              vlan: 10,
              voiceVlan: 20,
              allowedVlans: '1,3,5-10',
              isolationEnabled: false,
              rstpEnabled: true,
              stpGuard: 'disabled',
              stpPortFastTrunk: false,
              linkNegotiation: 'Auto negotiate',
              portScheduleId: '1234',
              udld: 'Alert only',
              accessPolicyType: 'Sticky MAC allow list',
              accessPolicyNumber: 2,
              macAllowList: ['34:56:fe:ce:8e:a0', '34:56:fe:ce:8e:a1'],
              macWhitelistLimit: 10,
              stickyMacAllowList: ['34:56:fe:ce:8e:b0', '34:56:fe:ce:8e:b1'],
              stickyMacAllowListLimit: 5,
              stormControlEnabled: true,
              adaptivePolicyGroupId: '123',
              peerSgtCapable: false,
              flexibleStackingEnabled: true,
              daiTrusted: false,
              profile: { enabled: false, id: '1284392014819', iname: 'iname' },
              dot3az: { enabled: false },
              highSpeed: { enabled: false },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.optionalKey(
            Schema.Literals(['loopback', 'oob_management', 'routed', 'vlan']),
          ),
          protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/routing/interfaces',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'A friendly name or description for the interface or VLAN (max length 128 characters).',
          }),
          mode: Schema.optionalKey(
            Schema.Literals(['loopback', 'oob_management', 'routed', 'vlan']).annotate({
              description:
                "L3 Interface mode, can be one of 'vlan', 'routed', 'loopback', or 'oob_management'. Default is 'vlan'. IOS XE firmware 17.18 or higher is required for 'routed' mode; IOS XE firmware 26.1.2 or higher is required for 'oob_management' mode.",
            }),
          ),
          subnet: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
            }),
          ),
          switchPortId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
            }),
          ),
          interfaceIp: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
            }),
          ),
          mtu: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
            }),
          ),
          multicastRouting: Schema.optionalKey(
            Schema.Literals(['IGMP snooping querier', 'disabled', 'enabled']).annotate({
              description:
                "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
            }),
          ),
          vlanId: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The VLAN this L3 interface is on. VLAN must be between 1 and 4094.',
            }),
          ),
          defaultGateway: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
            }),
          ),
          ospfSettings: Schema.optionalKey(
            Schema.Struct({
              area: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
                }),
              ),
              cost: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
                }),
              ),
              isPassiveEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
                }),
              ),
              networkType: Schema.optionalKey(
                Schema.Literals(['broadcast', 'point-to-point']).annotate({
                  description: 'OSPF network type',
                }),
              ),
            }).annotate({ description: 'The OSPF routing settings of the interface.' }),
          ),
          ipv6: Schema.optionalKey(
            Schema.Struct({
              assignmentMode: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
                }),
              ),
              prefix: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                }),
              ),
              address: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
                }),
              ),
              gateway: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
                }),
              ),
            }).annotate({ description: 'The IPv6 settings of the interface.' }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the VRF this interface belongs to.',
                }),
              ),
            }).annotate({
              description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
            }),
          ),
          loopback: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The loopback settings of the interface.' }),
          ),
          bidirectionalForwardingDetection: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether BFD is enabled on the L3 interface.',
                }),
              ),
              intervalInterface: Schema.optionalKey(
                Schema.Struct({
                  msecs: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'BFD transmit interval in milliseconds.',
                    }),
                  ),
                  minRx: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'Minimum BFD receive interval in milliseconds.',
                    }),
                  ),
                  multiplier: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'BFD detection multiplier.',
                    }),
                  ),
                }).annotate({ description: 'BFD interval configuration for the L3 interface.' }),
              ),
            }).annotate({ description: 'BFD configuration for the L3 interface.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              name: 'L3 interface',
              mode: 'vlan',
              subnet: '192.168.1.0/24',
              switchPortId: '1',
              interfaceIp: '192.168.1.2',
              mtu: 1500,
              multicastRouting: 'disabled',
              vlanId: 100,
              defaultGateway: '192.168.1.1',
              ospfSettings: {
                area: '0',
                cost: 1,
                isPassiveEnabled: true,
                networkType: 'broadcast',
              },
              ipv6: {
                assignmentMode: 'static',
                prefix: '2001:db8::/32',
                address: '2001:db8::1',
                gateway: '2001:db8::2',
              },
              vrf: { name: 'Blue' },
              bidirectionalForwardingDetection: {
                enabled: true,
                intervalInterface: { msecs: 100, minRx: 75, multiplier: 5 },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, interfaceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, interfaceId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A friendly name or description for the interface or VLAN (max length 128 characters).',
            }),
          ),
          subnet: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
            }),
          ),
          switchPortId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
            }),
          ),
          interfaceIp: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
            }),
          ),
          mtu: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
            }),
          ),
          multicastRouting: Schema.optionalKey(
            Schema.Literals(['IGMP snooping querier', 'disabled', 'enabled']).annotate({
              description:
                "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
            }),
          ),
          vlanId: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The VLAN this L3 interface is on. VLAN must be between 1 and 4094.',
            }),
          ),
          defaultGateway: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
            }),
          ),
          ospfSettings: Schema.optionalKey(
            Schema.Struct({
              area: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
                }),
              ),
              cost: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
                }),
              ),
              isPassiveEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
                }),
              ),
              networkType: Schema.optionalKey(
                Schema.Literals(['broadcast', 'point-to-point']).annotate({
                  description: 'OSPF network type',
                }),
              ),
            }).annotate({ description: 'The OSPF routing settings of the interface.' }),
          ),
          ipv6: Schema.optionalKey(
            Schema.Struct({
              assignmentMode: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
                }),
              ),
              prefix: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                }),
              ),
              address: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
                }),
              ),
              gateway: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
                }),
              ),
            }).annotate({ description: 'The IPv6 settings of the interface.' }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the VRF this interface belongs to.',
                }),
              ),
            }).annotate({
              description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
            }),
          ),
          loopback: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The loopback settings of the interface.' }),
          ),
          bidirectionalForwardingDetection: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether BFD is enabled on the L3 interface.',
                }),
              ),
              intervalInterface: Schema.optionalKey(
                Schema.Struct({
                  msecs: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'BFD transmit interval in milliseconds.',
                    }),
                  ),
                  minRx: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'Minimum BFD receive interval in milliseconds.',
                    }),
                  ),
                  multiplier: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'BFD detection multiplier.',
                    }),
                  ),
                }).annotate({ description: 'BFD interval configuration for the L3 interface.' }),
              ),
            }).annotate({ description: 'BFD configuration for the L3 interface.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              name: 'L3 interface',
              subnet: '192.168.1.0/24',
              switchPortId: '1',
              interfaceIp: '192.168.1.2',
              mtu: 1500,
              multicastRouting: 'disabled',
              vlanId: 100,
              defaultGateway: '192.168.1.1',
              ospfSettings: {
                area: '0',
                cost: 1,
                isPassiveEnabled: true,
                networkType: 'broadcast',
              },
              ipv6: {
                assignmentMode: 'static',
                prefix: '2001:db8::/32',
                address: '2001:db8::1',
                gateway: '2001:db8::2',
              },
              vrf: { name: 'Blue' },
              bidirectionalForwardingDetection: {
                enabled: true,
                intervalInterface: { msecs: 100, minRx: 75, multiplier: 5 },
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/devices/:serial/switch/routing/interfaces/:interfaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, interfaceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, interfaceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, interfaceId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dhcpMode: Schema.optionalKey(
            Schema.Literals(['dhcpDisabled', 'dhcpRelay', 'dhcpServer']).annotate({
              description:
                "The DHCP mode options for the switch interface\n       ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
            }),
          ),
          dhcpRelayServerIps: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The DHCP relay server IPs to which DHCP packets would get relayed for the switch interface',
            }),
          ),
          dhcpLeaseTime: Schema.optionalKey(
            Schema.Literals([
              '1 day',
              '1 hour',
              '1 week',
              '12 hours',
              '30 minutes',
              '4 hours',
            ]).annotate({
              description:
                "The DHCP lease time config for the dhcp server running on switch interface\n        ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
            }),
          ),
          dnsNameserversOption: Schema.optionalKey(
            Schema.Literals(['custom', 'googlePublicDns', 'openDns']).annotate({
              description:
                "The DHCP name server option for the dhcp server running on the switch interface\n        ('googlePublicDns', 'openDns' or 'custom')",
            }),
          ),
          dnsCustomNameservers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The DHCP name server IPs when DHCP name server option is\n        'custom'",
            }),
          ),
          bootOptionsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch\n        interface',
            }),
          ),
          bootNextServer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The PXE boot server IP for the DHCP server running on the switch interface',
            }),
          ),
          bootFileName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The PXE boot server filename for the DHCP server running on the switch interface',
            }),
          ),
          dhcpOptions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                code: Schema.String.annotate({
                  description:
                    'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
                }),
                type: Schema.Literals(['hex', 'integer', 'ip', 'text']).annotate({
                  description:
                    "The type of the DHCP option which should be one of\n          ('text', 'ip', 'integer' or 'hex')",
                }),
                value: Schema.String.annotate({ description: 'The value of the DHCP option' }),
              }),
            ).annotate({
              description:
                'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch interface',
            }),
          ),
          reservedIpRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                start: Schema.String.annotate({
                  description: 'The starting IP address of the reserved IP range',
                }),
                end: Schema.String.annotate({
                  description: 'The ending IP address of the reserved IP range',
                }),
                comment: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The comment for the reserved IP range' }),
                ),
              }),
            ).annotate({
              description:
                'Array of DHCP reserved IP assignments for the DHCP server running on the switch interface',
            }),
          ),
          fixedIpAssignments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({
                  description: 'The name of the client which has fixed IP address',
                }),
                mac: Schema.String.annotate({
                  description: 'The MAC address of the client which has fixed IP address',
                }),
                ip: Schema.String.annotate({
                  description:
                    'The IP address of the client which has fixed IP address assigned to it',
                }),
              }),
            ).annotate({
              description:
                'Array of DHCP fixed IP assignments for the DHCP server running on the switch interface',
            }),
          ),
          dhcpDefaultRouterIps: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The DHCP default router IPs for the DHCP server running on the switch interface',
            }),
          ),
          dhcpDomainName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The DHCP domain name for the DHCP server running on the switch interface',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              dhcpMode: 'dhcpServer',
              dhcpRelayServerIps: ['1.2.3.4'],
              dhcpLeaseTime: '1 day',
              dnsNameserversOption: 'custom',
              dnsCustomNameservers: ['8.8.8.8, 8.8.4.4'],
              bootOptionsEnabled: true,
              bootNextServer: '1.2.3.4',
              bootFileName: 'home_boot_file',
              dhcpOptions: [{ code: '5', type: 'text', value: 'five' }],
              reservedIpRanges: [
                { start: '192.168.1.1', end: '192.168.1.10', comment: 'A reserved IP range' },
              ],
              fixedIpAssignments: [
                {
                  name: 'Cisco Meraki valued client',
                  mac: '22:33:44:55:66:77',
                  ip: '192.168.1.12',
                },
              ],
              dhcpDefaultRouterIps: '192.168.1.1, 192.168.1.2',
              dhcpDomainName: 'example.com',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/staticRoutes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/routing/staticRoutes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name or description for layer 3 static route' }),
          ),
          subnet: Schema.String.annotate({
            description:
              'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
          }),
          nextHopIp: Schema.String.annotate({
            description:
              'IP address of the next hop device to which the device sends its traffic for the subnet',
          }),
          advertiseViaOspfEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Option to advertise static route via OSPF' }),
          ),
          preferOverOspfRoutesEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Option to prefer static route over OSPF routes',
            }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the VRF this static route belongs to',
                }),
              ),
              leakRouteToDefaultVrf: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not next-hop IP is reachable via default VRF',
                }),
              ),
            }).annotate({
              description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              name: 'My route',
              subnet: '192.168.1.0/24',
              nextHopIp: '1.2.3.4',
              advertiseViaOspfEnabled: false,
              preferOverOspfRoutesEnabled: false,
              vrf: { name: 'Blue', leakRouteToDefaultVrf: false },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, staticRouteId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, staticRouteId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name or description for layer 3 static route' }),
          ),
          subnet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
            }),
          ),
          nextHopIp: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP address of the next hop device to which the device sends its traffic for the subnet',
            }),
          ),
          managementNextHop: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional fallback IP address for management traffic',
            }),
          ),
          advertiseViaOspfEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Option to advertise static route via OSPF' }),
          ),
          preferOverOspfRoutesEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Option to prefer static route over OSPF routes',
            }),
          ),
          vrf: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the VRF this static route belongs to',
                }),
              ),
              leakRouteToDefaultVrf: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not next-hop IP is reachable via default VRF',
                }),
              ),
            }).annotate({
              description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              name: 'My route',
              subnet: '192.168.1.0/24',
              nextHopIp: '1.2.3.4',
              managementNextHop: '1.2.3.5',
              advertiseViaOspfEnabled: false,
              preferOverOspfRoutesEnabled: false,
              vrf: { name: 'Blue', leakRouteToDefaultVrf: false },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/devices/:serial/switch/routing/staticRoutes/:staticRouteId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, staticRouteId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switch/warmSpare',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/switch/warmSpare',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description: 'Enable or disable warm spare for a switch',
          }),
          spareSerial: Schema.optionalKey(
            Schema.String.annotate({ description: 'Serial number of the warm spare switch' }),
          ),
        }).annotate({ jsonSchemaExamples: [{ enabled: true, spareSerial: 'Q234-ABCD-0002' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/alternateManagementInterface/ipv6',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addresses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                protocol: Schema.optionalKey(
                  Schema.Literals(['ipv4', 'ipv6']).annotate({
                    description: 'The IP protocol used for the address',
                  }),
                ),
                assignmentMode: Schema.optionalKey(
                  Schema.Literals(['dynamic', 'static']).annotate({
                    description: 'The type of address assignment. Either static or dynamic.',
                  }),
                ),
                address: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The IP address configured for the alternate management interface',
                  }),
                ),
                gateway: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The gateway address configured for the alternate managment interface',
                  }),
                ),
                prefix: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The IPv6 prefix length of the IPv6 interface. Required if IPv6 object is included.',
                  }),
                ),
                nameservers: Schema.optionalKey(
                  Schema.Struct({
                    addresses: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                      }),
                    ),
                  }).annotate({ description: 'The DNS servers settings for this address.' }),
                ),
              }),
            ).annotate({ description: 'configured alternate management interface addresses' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              addresses: [
                {
                  protocol: 'ipv6',
                  assignmentMode: 'static',
                  address: '2001:db8:3c4d:15::1',
                  gateway: 'fe80:db8:c15:c0:d0c::10ca:1d02',
                  prefix: '2001:db8:3c4d:15::/64',
                  nameservers: { addresses: ['2001:db8:3c4d:15::1', '2001:db8:3c4d:15::1'] },
                },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/bluetooth/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/bluetooth/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
            }),
          ),
          major: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
            }),
          ),
          minor: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { uuid: '00000000-0000-0000-0000-000000000000', major: 13, minor: 125 },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/connectionStats',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(604800),
              ),
          ),
          band: Schema.optionalKey(Schema.Literals(['2.4', '5', '6'])),
          ssid: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(
                Schema.decodeTo(
                  Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
                ),
              ),
          ),
          apTag: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/electronicShelfLabel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/electronicShelfLabel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Turn ESL features on and off for this device',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ channel: '1', enabled: true }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/latencyStats',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(604800),
              ),
          ),
          band: Schema.optionalKey(Schema.Literals(['2.4', '5', '6'])),
          ssid: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(
                Schema.decodeTo(
                  Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
                ),
              ),
          ),
          apTag: Schema.optionalKey(Schema.String),
          vlan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/radio/overrides',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/radio/overrides',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rfProfile: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The ID of an RF profile to assign to the device. If this field is omitted, the device's existing RF profile assignment will remain unchanged. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).",
                }),
              ),
            }).annotate({
              description:
                "This device's RF profile. If omitted, the existing RF profile assignment remains unchanged.",
            }),
          ),
          radios: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Enable radio. Setting to false will set tx power to -1.',
                  }),
                ),
                index: Schema.String.annotate({ description: 'Indicates which radio to override' }),
                channel: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'Sets a radio override channel. Can be null to use auto channel.',
                  }),
                ),
                targetPower: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'Set a radio override target power (dBm). Can be null to use auto power range.',
                  }),
                ),
                channelWidth: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'Set a radio override channel width. Can be null to use auto channel width.',
                  }),
                ),
              }),
            ).annotate({
              description:
                "Radio overrides. If omitted, existing per-radio override settings remain unchanged. If provided, only the radios included in the array are updated; the array does not replace the device's full existing set of radio overrides. Read-only response fields for each radio, such as 'band', may be included in the request body and are ignored.",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              rfProfile: { id: '1234' },
              radios: [
                { enabled: true, index: '1', channel: 149, targetPower: 15, channelWidth: 20 },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/radio/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/radio/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rfProfileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
            }),
          ),
          twoFourGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
                ).annotate({
                  description:
                    "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 2.4 GHz.' }),
          ),
          fiveGhzSettings: Schema.optionalKey(
            Schema.Struct({
              channel: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Literals([
                    36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132,
                    136, 140, 144, 149, 153, 157, 161, 165, 169, 173, 177,
                  ]),
                ).annotate({
                  description:
                    "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
                }),
              ),
              channelWidth: Schema.optionalKey(
                Schema.NullOr(Schema.Literals([0, 20, 40, 80, 160])).annotate({
                  description:
                    "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
                }),
              ),
              targetPower: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
                }),
              ),
            }).annotate({ description: 'Manual radio settings for 5 GHz.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              rfProfileId: '1234',
              twoFourGhzSettings: { channel: 11, targetPower: 21 },
              fiveGhzSettings: { channel: 149, channelWidth: 20, targetPower: 15 },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/wireless/zigbee/enrollments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/wireless/zigbee/enrollments/:enrollmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serial: Schema.String, enrollmentId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
