import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ProblemSchema = z
  .object({
    type: z.string().default('about:blank').exactOptional(),
    title: z.string().exactOptional(),
    status: z.int().exactOptional(),
    detail: z.string().exactOptional(),
    error: z.string().exactOptional(),
  })
  .meta({
    description:
      "RFC 9457 problem details; the legacy 'error' member duplicates 'detail' for backward compatibility.",
  })

export type Problem = z.infer<typeof ProblemSchema>

export const CustomFieldSchema = z
  .object({
    id: z.int().exactOptional(),
    title: z.string().exactOptional(),
    type: z.string().exactOptional(),
    masked: z.int().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({
    description:
      "A custom field value attached to an item. Fields restricted via 'Restrict Visibility to' (categories.role_visibility) are omitted entirely for users holding none of the required roles; their value is never decrypted nor returned. No admin bypass.",
  })

export type CustomField = z.infer<typeof CustomFieldSchema>

export const ItemSchema = z.object({
  id: z.int().exactOptional(),
  revision: z
    .int()
    .meta({
      description:
        'Monotonic revision of the item, bumped on every content change. Compare it against a cached copy to detect staleness; the larger value is the newer one.',
    })
    .exactOptional(),
  revision_changed_at: z
    .int()
    .nullable()
    .meta({
      description:
        'Unix UTC timestamp in seconds paired with revision. It changes on functional content revisions, never on reads or ciphertext-only rewrites; null means the date is unknown.',
    })
    .exactOptional(),
  label: z.string().exactOptional(),
  description: z.string().exactOptional(),
  pwd: z.string().meta({ description: 'Decrypted password' }).exactOptional(),
  url: z.string().exactOptional(),
  login: z.string().exactOptional(),
  email: z.string().exactOptional(),
  viewed_no: z.int().exactOptional(),
  fa_icon: z.string().nullable().exactOptional(),
  inactif: z.int().exactOptional(),
  perso: z.int().exactOptional(),
  id_tree: z.int().exactOptional(),
  folder_label: z.string().nullable().exactOptional(),
  path: z.string().exactOptional(),
  totp: z.string().nullable().exactOptional(),
  totp_algorithm: z.enum(['sha1', 'sha256', 'sha512']).exactOptional(),
  totp_digits: z.union([z.literal(6), z.literal(8)]).exactOptional(),
  totp_period: z.int().min(1).max(86400).exactOptional(),
  favicon_url: z.string().nullable().exactOptional(),
  tags: z.string().nullable().exactOptional(),
  anyone_can_modify: z.union([z.int(), z.string()]).exactOptional(),
  fields: z.array(CustomFieldSchema).exactOptional(),
  renewal_period: z
    .int()
    .min(0)
    .max(36500)
    .meta({
      description:
        'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Ordinary renewal is inactive for all LAPR-linked items while the LAPR module is enabled.',
    })
    .exactOptional(),
})

export type Item = z.infer<typeof ItemSchema>

export const ItemSummarySchema = z.object({
  id: z.int().exactOptional(),
  revision: z
    .int()
    .meta({
      description:
        'Monotonic revision of the item, bumped on every content change. Compare it against a cached copy to detect staleness; the larger value is the newer one.',
    })
    .exactOptional(),
  revision_changed_at: z
    .int()
    .nullable()
    .meta({
      description:
        'Unix UTC timestamp in seconds paired with revision; null when the date is unknown.',
    })
    .exactOptional(),
  label: z.string().exactOptional(),
  login: z.string().exactOptional(),
  url: z.string().exactOptional(),
  folder_id: z.int().exactOptional(),
  has_otp: z.int().exactOptional(),
  favicon_url: z.string().exactOptional(),
})

export type ItemSummary = z.infer<typeof ItemSummarySchema>

export const ItemCreateBodySchema = z.object({
  label: z.string(),
  folder_id: z.int(),
  password: z.string(),
  description: z.string().exactOptional(),
  login: z.string(),
  email: z.string(),
  url: z.string(),
  tags: z.string(),
  anyone_can_modify: z.int(),
  icon: z.string().exactOptional(),
  totp: z
    .string()
    .meta({ description: 'Base32 secret or otpauth://totp provisioning URI' })
    .exactOptional(),
  totp_algorithm: z.enum(['sha1', 'sha256', 'sha512']).default('sha1').exactOptional(),
  totp_digits: z
    .union([z.literal(6), z.literal(8)])
    .default(6)
    .exactOptional(),
  totp_period: z.int().min(1).max(86400).default(30).exactOptional(),
  fields: z
    .array(z.object({ id: z.int().exactOptional(), value: z.string().exactOptional() }))
    .exactOptional(),
  renewal_period: z
    .int()
    .min(0)
    .max(36500)
    .default(0)
    .meta({
      description:
        'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Ordinary renewal is inactive for all LAPR-linked items while the LAPR module is enabled.',
    })
    .exactOptional(),
})

export type ItemCreateBody = z.infer<typeof ItemCreateBodySchema>

export const ItemUpdateBodySchema = z.object({
  id: z.int(),
  revision: z
    .int()
    .meta({
      description:
        'Optional precondition, not an updatable field: the revision the edit was based on. The update is refused with 409 when the server has moved on since. Omitting it keeps the previous last-writer-wins behaviour.',
    })
    .exactOptional(),
  label: z.string().exactOptional(),
  password: z.string().exactOptional(),
  description: z.string().exactOptional(),
  login: z.string().exactOptional(),
  email: z.string().exactOptional(),
  url: z.string().exactOptional(),
  tags: z.string().exactOptional(),
  anyone_can_modify: z.int().exactOptional(),
  icon: z.string().exactOptional(),
  folder_id: z.int().exactOptional(),
  totp: z
    .string()
    .meta({
      description:
        'Base32 secret, otpauth://totp provisioning URI, or an empty string to remove TOTP',
    })
    .exactOptional(),
  totp_algorithm: z.enum(['sha1', 'sha256', 'sha512']).exactOptional(),
  totp_digits: z.union([z.literal(6), z.literal(8)]).exactOptional(),
  totp_period: z.int().min(1).max(86400).exactOptional(),
  fields: z
    .array(z.object({ id: z.int().exactOptional(), value: z.string().exactOptional() }))
    .exactOptional(),
  renewal_period: z
    .int()
    .min(0)
    .max(36500)
    .meta({
      description:
        'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Omission preserves the stored value. Changing the period does not reset password age. While LAPR is enabled, changing this value for a managed account or an endpoint connection credential returns HTTP 409; omitting it or resending the current value is allowed.',
    })
    .exactOptional(),
})

export type ItemUpdateBody = z.infer<typeof ItemUpdateBodySchema>

export const FolderCreateBodySchema = z.any()

export type FolderCreateBody = z.infer<typeof FolderCreateBodySchema>

export const FolderUpdateBodySchema = z.object({
  id: z.int().meta({ description: 'Folder id to update (required).' }),
  title: z.string().exactOptional(),
  parent_id: z
    .int()
    .meta({
      description: 'New parent id (move). Cross-domain personal ↔ shared moves are rejected (422).',
    })
    .exactOptional(),
  complexity: z
    .union([z.literal(0), z.literal(20), z.literal(38), z.literal(48), z.literal(60)])
    .meta({
      description:
        'Password complexity level. Must be one of the TeamPass levels; any other value is rejected with 422.',
    })
    .exactOptional(),
  duration: z.int().exactOptional(),
  create_auth_without: z
    .int()
    .meta({
      description:
        "Allow item creation below the folder's minimum password strength (0/1). Omitted: preserve the current value, including when moving the folder.",
    })
    .exactOptional(),
  edit_auth_without: z
    .int()
    .meta({
      description:
        "Allow item editing below the folder's minimum password strength (0/1). Omitted: preserve the current value, including when moving the folder.",
    })
    .exactOptional(),
  deletion_protected: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Administrative protection against accidental deletion (0/1). Only an administrator may change it. A protected folder also prevents deletion of an ancestor subtree containing it.',
    })
    .exactOptional(),
  icon: z.string().exactOptional(),
  icon_selected: z.string().exactOptional(),
})

export type FolderUpdateBody = z.infer<typeof FolderUpdateBodySchema>

export const CreatedResultSchema = z.object({
  error: z.boolean().exactOptional(),
  message: z.string().exactOptional(),
  newId: z.int().exactOptional(),
  revision: z.int().meta({ description: 'Revision allocated to the new item' }).exactOptional(),
  revision_changed_at: z
    .int()
    .nullable()
    .meta({
      description:
        'Unix UTC timestamp in seconds paired with the allocated revision; null when the date is unknown.',
    })
    .exactOptional(),
})

export type CreatedResult = z.infer<typeof CreatedResultSchema>

export const FolderUpdateResultSchema = z.object({
  error: z.boolean().exactOptional(),
  message: z.string().exactOptional(),
  id: z.int().exactOptional(),
})

export type FolderUpdateResult = z.infer<typeof FolderUpdateResultSchema>

export const FolderDeleteResultSchema = z.object({
  error: z.boolean().exactOptional(),
  message: z.string().exactOptional(),
  deleted_folders: z
    .array(z.int())
    .meta({ description: 'Ids of the folder and every descendant that was soft-deleted.' })
    .exactOptional(),
  deleted_items_count: z.int().exactOptional(),
})

export type FolderDeleteResult = z.infer<typeof FolderDeleteResultSchema>

type FolderNodeType = {
  id?: number
  title?: string
  isVisible?: boolean
  complexity?: 0 | 20 | 38 | 48 | 60
  childrens?: FolderNodeType[]
}

export const FolderNodeSchema: z.ZodType<FolderNodeType> = z.object({
  id: z.int().exactOptional(),
  title: z.string().exactOptional(),
  isVisible: z.boolean().exactOptional(),
  complexity: z
    .union([z.literal(0), z.literal(20), z.literal(38), z.literal(48), z.literal(60)])
    .meta({
      description:
        'Minimum password strength required for items in this folder. 0 when no rule is set.',
    })
    .exactOptional(),
  childrens: z.array(z.lazy(() => FolderNodeSchema)).exactOptional(),
})

export type FolderNode = z.infer<typeof FolderNodeSchema>

export const WritableFolderSchema = z.object({
  id: z.int(),
  label: z.string(),
  level: z.int(),
  parent_id: z.int(),
  first_position: z.int(),
  position: z
    .int()
    .meta({
      description:
        'MPTT left bound. The list is already sorted on it; use it to restore tree order after a client-side re-sort.',
    }),
  complexity: z
    .union([z.literal(0), z.literal(20), z.literal(38), z.literal(48), z.literal(60)])
    .meta({
      description:
        'Minimum password strength required for items in this folder. 0 when no rule is set.',
    }),
  is_readonly: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        '1 when the resolved item access type is R. ND/NE/NDNE are NOT read-only — check can_edit and can_delete.',
    }),
  access_type: z
    .enum(['R', 'W', 'NE', 'ND', 'NDNE'])
    .meta({
      description:
        "Effective access level for items contained in this folder, least-permissive-wins across all the user's roles (R > NDNE > NE = ND > W).",
    }),
  can_create: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Item right: 1 when the user may create an item in this folder (false only for R). This does not authorize creating a subfolder.',
    }),
  can_edit: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Item right: 1 when the user may edit existing items in this folder (false for NE, NDNE and R). This does not authorize renaming or moving the folder.',
    }),
  can_delete: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Item right: 1 when the user may delete items in this folder (false for ND, NDNE and R). This does not authorize deleting the folder.',
    }),
  is_personal: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        "1 when the folder is part of a personal folder tree; 0 for the shared domain. This endpoint only ever lists the caller's own personal folders, so in practice 1 means 'mine'.",
    }),
  is_personal_root: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        '1 for the protected root of the personal folder domain. A personal root cannot be renamed, moved or deleted.',
    }),
  deletion_protected: z
    .union([z.literal(0), z.literal(1)])
    .meta({ description: '1 when this folder itself is protected against accidental deletion.' }),
  contains_deletion_protected: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        '1 when this folder or any descendant is protected, so deleting this subtree is blocked.',
    }),
  can_create_subfolder: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Folder-management hint: 1 when POST /folder/create may use this folder as its parent according to the current access, read-only state, API create permission and global folder-management rules. The create route performs the final validation.',
    }),
  can_rename_folder: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Folder-management hint: 1 when the source folder is eligible for rename according to the current access, read-only state, API update permission, global folder-management rules and personal-root protection. PUT /folder/update performs the final validation.',
    }),
  can_move_folder: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Folder-management hint for the source only: 1 when the source folder is eligible to move. PUT /folder/update separately validates the chosen destination, including access, read-only state, cycles, personal/shared domain boundaries and root permission.',
    }),
  can_delete_folder: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Folder-management hint: 1 when the source folder is eligible for deletion according to the current access, read-only state, API delete permission, global folder-management rules, personal-root protection and administrative deletion protection in its subtree. DELETE /folder/delete performs the final validation, including LAPR relationships at mutation time.',
    }),
})

export type WritableFolder = z.infer<typeof WritableFolderSchema>

export const UserSchema = z.object({
  id: z.int().exactOptional(),
  login: z.string().exactOptional(),
  name: z.string().nullable().exactOptional(),
  lastname: z.string().nullable().exactOptional(),
  email: z.string().nullable().exactOptional(),
  admin: z.int().exactOptional(),
  gestionnaire: z.int().exactOptional(),
  disabled: z.int().exactOptional(),
  last_connection_time: z.union([z.int(), z.string()]).nullable().exactOptional(),
  is_ready_for_usage: z.int().exactOptional(),
  personal_folder: z.int().exactOptional(),
  auth_type: z.string().exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const WebauthnCreateBodySchema = z.object({
  item_id: z
    .int()
    .min(1)
    .meta({
      description:
        "Existing item the passkey is attached to. It inherits the item's folder rights, restriction and recycle bin.",
    }),
  rp_id: z
    .string()
    .meta({
      description:
        'Relying party id requested by the site (a domain, e.g. github.com). Must be the host of the client data origin or one of its parent domains.',
    }),
  rp_name: z.string().max(255).exactOptional(),
  user_handle: z
    .string()
    .regex(/^[A-Za-z0-9_-]+$/)
    .meta({ description: 'Relying party user id (1 to 64 bytes), base64url.' }),
  user_name: z.string().max(255).exactOptional(),
  user_display_name: z.string().max(255).exactOptional(),
  pub_key_cred_params: z
    .array(
      z.xor([
        z.int(),
        z.object({ type: z.string().exactOptional(), alg: z.int().exactOptional() }),
      ]),
    )
    .meta({
      description:
        'Algorithms accepted by the relying party, as COSE identifiers or PublicKeyCredentialParameters objects. ES256 (-7) must be among them; an empty list means the WebAuthn default.',
    })
    .exactOptional(),
  client_data_json: z
    .string()
    .regex(/^[A-Za-z0-9_-]+$/)
    .meta({
      description:
        "Client data JSON built by the extension (type webauthn.create), base64url. Its origin must be the tab's real origin, taken from the browser, never from the page.",
    }),
  user_verified: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the extension verified the user (sets the UV flag).' })
    .exactOptional(),
  excluded_credential_ids: z
    .array(
      z
        .string()
        .regex(/^[A-Za-z0-9_-]+$/)
        .meta({ description: 'Credential id, base64url.' }),
    )
    .max(100)
    .meta({ description: 'excludeCredentials of the relying party. A match answers 409.' })
    .exactOptional(),
})

export type WebauthnCreateBody = z.infer<typeof WebauthnCreateBodySchema>

export const WebauthnCreatedCredentialSchema = z.object({
  id: z.int().meta({ description: 'TeamPass identifier of the passkey' }),
  item_id: z.int(),
  rp_id: z.string(),
  credential_id: z
    .string()
    .regex(/^[A-Za-z0-9_-]+$/)
    .meta({
      description: 'Server-generated credential id, also the rawId of the PublicKeyCredential.',
    }),
  user_handle: z
    .string()
    .regex(/^[A-Za-z0-9_-]+$/)
    .meta({ description: 'Relying party user id' }),
  attestation_object: z
    .string()
    .regex(/^[A-Za-z0-9_-]+$/)
    .meta({ description: 'CBOR attestation object, format none.' }),
  authenticator_data: z
    .string()
    .regex(/^[A-Za-z0-9_-]+$/)
    .meta({
      description:
        'Authenticator data, for AuthenticatorAttestationResponse.getAuthenticatorData().',
    }),
  public_key: z
    .string()
    .regex(/^[A-Za-z0-9_-]+$/)
    .meta({
      description: 'DER SubjectPublicKeyInfo, for AuthenticatorAttestationResponse.getPublicKey().',
    }),
  public_key_algorithm: z.literal(-7),
  transports: z.array(z.string()),
})

export type WebauthnCreatedCredential = z.infer<typeof WebauthnCreatedCredentialSchema>

export const WebauthnCredentialSchema = z
  .object({
    id: z.int().exactOptional(),
    credential_id: z
      .string()
      .regex(/^[A-Za-z0-9_-]+$/)
      .meta({ description: 'Credential id' })
      .exactOptional(),
    rp_id: z.string().exactOptional(),
    rp_name: z.string().nullable().exactOptional(),
    user_handle: z
      .string()
      .regex(/^[A-Za-z0-9_-]+$/)
      .meta({ description: 'Relying party user id' })
      .exactOptional(),
    user_name: z.string().nullable().exactOptional(),
    user_display_name: z.string().nullable().exactOptional(),
    item_id: z.int().exactOptional(),
    item_label: z.string().exactOptional(),
    folder_id: z.int().exactOptional(),
    created_at: z.int().meta({ description: 'Unix UTC timestamp' }).exactOptional(),
    last_used_at: z.int().nullable().meta({ description: 'Unix UTC timestamp' }).exactOptional(),
  })
  .meta({ description: 'Passkey metadata. Key material is never returned.' })

export type WebauthnCredential = z.infer<typeof WebauthnCredentialSchema>

export const WebauthnAssertBodySchema = z.object({
  credential_id: z
    .string()
    .regex(/^[A-Za-z0-9_-]+$/)
    .meta({ description: 'Credential id' }),
  rp_id: z
    .string()
    .meta({ description: "Relying party id requested by the site. Must equal the passkey's." }),
  client_data_json: z
    .string()
    .regex(/^[A-Za-z0-9_-]+$/)
    .meta({
      description:
        'Client data JSON built by the extension (type webauthn.get), base64url. Signed as is.',
    }),
  user_verified: z.boolean().default(false).exactOptional(),
})

export type WebauthnAssertBody = z.infer<typeof WebauthnAssertBodySchema>

export const WebauthnAssertionSchema = z.object({
  credential_id: z
    .string()
    .regex(/^[A-Za-z0-9_-]+$/)
    .meta({ description: 'Credential id' }),
  authenticator_data: z
    .string()
    .regex(/^[A-Za-z0-9_-]+$/)
    .meta({ description: 'Authenticator data' }),
  signature: z
    .string()
    .regex(/^[A-Za-z0-9_-]+$/)
    .meta({ description: 'DER ECDSA signature of authenticatorData ‖ SHA-256(clientDataJSON)' }),
  user_handle: z
    .string()
    .regex(/^[A-Za-z0-9_-]+$/)
    .meta({ description: 'Relying party user id' }),
})

export type WebauthnAssertion = z.infer<typeof WebauthnAssertionSchema>

export const DevicePairingClaimSchema = z.object({
  pairing_id: z.string().regex(/^[a-f0-9]{32}$/),
  pairing_secret: z.string().regex(/^[A-Za-z0-9_-]{43}$/),
  challenge: z.string().regex(/^[A-Za-z0-9_-]{43}$/),
  public_key: z
    .string()
    .max(2048)
    .meta({
      description: 'Ephemeral RSA-3072 public PEM, exponent 65537; private keys are refused.',
    }),
  device_label: z.string().min(1).max(128),
})

export type DevicePairingClaim = z.infer<typeof DevicePairingClaimSchema>

export const DevicePairingProofSchema = z.object({
  pairing_id: z.string().regex(/^[a-f0-9]{32}$/),
  claim_id: z.string().regex(/^[a-f0-9]{32}$/),
  verifier: z.string().regex(/^[A-Za-z0-9_-]{43}$/),
})

export type DevicePairingProof = z.infer<typeof DevicePairingProofSchema>

export const DevicePairingStateSchema = z.object({
  pairing_id: z.string().regex(/^[a-f0-9]{32}$/),
  state: z.enum([
    'awaiting_scan',
    'awaiting_approval',
    'approved',
    'delivered',
    'completed',
    'rejected',
    'cancelled',
    'expired',
  ]),
  expires_at: z.int(),
  server_time: z.int(),
  poll_interval: z.literal(2),
  claim_id: z
    .string()
    .regex(/^[a-f0-9]{32}$/)
    .exactOptional(),
  comparison_code: z
    .string()
    .regex(/^[0-9]{6}$/)
    .exactOptional(),
  key_fingerprint: z
    .string()
    .regex(/^[a-f0-9]{64}$/)
    .exactOptional(),
  handoff: z
    .object({
      version: z.literal(1),
      algorithm: z.literal('RSA-OAEP-256'),
      key_fingerprint: z.string(),
      ciphertext: z
        .string()
        .meta({
          description:
            'Base64url OAEP ciphertext of the 64 ASCII PAT characters. SHA-256, MGF1-SHA256, empty label.',
        }),
      server_url: z.url(),
      username: z.string(),
      delivery_until: z.int(),
      credential_id: z.int(),
      credential_expires_at: z.int(),
    })
    .exactOptional(),
})

export type DevicePairingState = z.infer<typeof DevicePairingStateSchema>

export const DevicePairingCapabilitiesSchema = z.object({
  type: z.literal('teampass.device-pairing'),
  version: z.literal(1),
  experimental: z.literal(true),
  algorithm: z.literal('RSA-OAEP-256'),
  key_bits: z.literal(3072),
  credential_status: z.literal(true).exactOptional(),
  credential_lifetime_days: z.int().min(1).max(3650).exactOptional(),
  ttl: z.literal(180),
  poll_interval: z.literal(2),
})

export type DevicePairingCapabilities = z.infer<typeof DevicePairingCapabilitiesSchema>

export const OfflineVaultPolicySchema = z.object({
  enabled: z
    .boolean()
    .meta({ description: 'The administrator allows offline vaults on this instance' }),
  allowed: z
    .boolean()
    .meta({
      description:
        'enabled, the caller is not an administrator, and holds an allowed role. false: the client erases its copy',
    }),
  reason: z
    .enum(['disabled', 'admin', 'role_not_allowed'])
    .nullable()
    .meta({ description: 'Why allowed is false; null when allowed' }),
  retention_days: z.object({
    max: z
      .int()
      .min(1)
      .max(365)
      .meta({ description: 'Longest time a copy may live without a successful contact' }),
    default: z.int().min(1),
  }),
  totp_allowed: z
    .boolean()
    .meta({
      description:
        'TOTP secrets may be kept in the copy. false: the client drops them before storing',
    }),
  personal_folders_allowed: z
    .boolean()
    .meta({ description: 'Items of personal folders may be kept in the copy' }),
  min_sync_interval_minutes: z
    .int()
    .min(15)
    .max(1440)
    .meta({ description: 'Shortest interval between two automatic synchronizations' }),
})

export type OfflineVaultPolicy = z.infer<typeof OfflineVaultPolicySchema>

export const SecureSendPolicySchema = z.object({
  enabled: z
    .boolean()
    .meta({ description: 'One-time view links and secure_send_api_enabled are both on' }),
  item_send_allowed: z
    .boolean()
    .meta({
      description:
        'enabled, and the caller is not an administrator (administrators have no item access)',
    }),
  note_send_allowed: z
    .boolean()
    .meta({
      description:
        'enabled, and note sends are allowed by the administrator (every account, administrators included)',
    }),
  require_passphrase: z.boolean(),
  passphrase_max_bytes: z.literal(1024),
  note_max_bytes: z
    .literal(16000)
    .meta({ description: 'Maximum size of a note, in UTF-8 bytes of its five members together' }),
  days: z.object({ max: z.int().min(1), default: z.int().min(1) }),
  views: z.object({ max: z.int().min(1), default: z.int().min(1) }),
  public_address_available: z
    .boolean()
    .meta({
      description:
        'A valid public Secure Send address is configured (public_address can be requested)',
    }),
  totp_allowed: z
    .boolean()
    .meta({ description: 'false for read-only accounts: include_totp is then ignored' }),
  email: z.object({ allowed: z.boolean(), configured: z.boolean() }),
  sender_name_shown: z
    .boolean()
    .meta({ description: "The recipient sees the sender's display name" }),
})

export type SecureSendPolicy = z.infer<typeof SecureSendPolicySchema>

export const SecureSendNoteSchema = z
  .strictObject({
    title: z.string().meta({ description: 'Shown as the label' }).exactOptional(),
    secret: z.string().meta({ description: 'Shown as the password' }).exactOptional(),
    note: z
      .string()
      .meta({ description: 'Shown as the description, line breaks kept' })
      .exactOptional(),
    login: z.string().exactOptional(),
    url: z.string().exactOptional(),
  })
  .meta({
    description:
      'Content of a note send. Every member is an optional string (null = omitted); secret or note must be non-blank (else 400 empty_note). Together at most note_max_bytes UTF-8 bytes. title, login and url are trimmed.',
  })

export type SecureSendNote = z.infer<typeof SecureSendNoteSchema>

export const SecureSendCreateBodySchema = z
  .any()
  .meta({
    description:
      'Unknown members are refused (400). A null optional member counts as omitted. An item send needs item_id and refuses note; a note send needs note and refuses item_id and include_totp.',
  })

export type SecureSendCreateBody = z.infer<typeof SecureSendCreateBodySchema>

export const SecureSendCreatedSchema = z.object({
  id: z.int().meta({ description: 'Link identifier, the id of DELETE /secureSend/revoke' }),
  type: z.enum(['item', 'note']),
  url: z
    .url()
    .meta({
      description:
        'Bearer secret: anyone holding it (and the passphrase, if any) can open the link',
    }),
  item_id: z.int().nullable().meta({ description: 'null for a note' }),
  expires_at: z.int().meta({ description: 'Unix timestamp' }),
  max_views: z.int(),
  has_passphrase: z.boolean(),
  public_address: z.boolean(),
  totp_included: z.boolean().meta({ description: 'Always false for a note' }),
  description_truncated: z
    .boolean()
    .meta({
      description:
        'The item description was shortened to fit the link storage (always false for a note)',
    }),
  email_queued: z.boolean(),
})

export type SecureSendCreated = z.infer<typeof SecureSendCreatedSchema>

export const SecureSendLinkSchema = z.object({
  id: z.int().meta({ description: 'Link identifier, the id of DELETE /secureSend/revoke' }),
  type: z.enum(['item', 'note']),
  item_id: z.int().nullable().meta({ description: 'null for a note' }),
  folder_id: z
    .int()
    .nullable()
    .meta({ description: 'Current folder of the item; null for a note' }),
  label: z
    .string()
    .nullable()
    .meta({
      description:
        'Current item label (HTML entities decoded: escape it when rendering); null for a note, whose title only exists inside the encrypted link',
    }),
  has_passphrase: z.boolean(),
  expires_at: z.int().meta({ description: 'Unix timestamp' }),
  max_views: z.int(),
  remaining_views: z.int().min(0),
  suspended: z
    .boolean()
    .meta({
      description:
        'The link cannot be opened while a policy forbids it (note sends disabled, or a passphrase now required); it still counts and can be revoked',
    }),
  email_status: z
    .enum(['queued', 'accepted', 'failed', 'not_sent', 'unknown'])
    .nullable()
    .meta({
      description:
        'Email invitation outcome; null when the link was not emailed. accepted means accepted by the mail server, not delivered',
    }),
})

export type SecureSendLink = z.infer<typeof SecureSendLinkSchema>

export const SecureSendRevokedSchema = z.object({
  id: z.int().meta({ description: 'Identifier of the revoked link' }),
})

export type SecureSendRevoked = z.infer<typeof SecureSendRevokedSchema>

export const SecureSendProblemSchema = z.intersection(
  ProblemSchema,
  z.object({
    reason: z
      .enum([
        'secure_send_disabled',
        'invalid_payload',
        'invalid_email',
        'empty_note',
        'not_found',
        'not_allowed',
        'email_not_allowed',
        'notes_not_allowed',
        'passphrase_required',
        'cannot_decrypt',
        'totp_unusable',
        'email_requires_https',
        'email_rate_limited',
        'email_not_configured',
        'invalid_public_url',
        'server_error',
      ])
      .meta({ description: 'Stable machine-readable cause; map it, not the detail text' })
      .exactOptional(),
  }),
)

export type SecureSendProblem = z.infer<typeof SecureSendProblemSchema>

export const LimitParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0).max(500),
)
export const OffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0),
)
export const IdempotencyKeyParamsSchema = z
  .string()
  .regex(/^[!-~]+$/)
  .min(1)
  .max(128)

export const XTotalCountHeaderSchema = z.int()
export const IdempotencyReplayedHeaderSchema = z.literal('true')

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const JwtTokenResponse = {
  description: 'Authentication succeeded',
  content: {
    'application/json': {
      schema: z.object({
        token: z.string(),
        teampass_version: z
          .string()
          .regex(/^\d+\.\d+\.\d+\.\d+$/)
          .meta({
            description:
              'Complete TeamPass server release version returned in the response body, outside the JWT.',
            examples: ['3.2.1.2'],
          }),
        teampass_version_major: z
          .string()
          .regex(/^\d+\.\d+\.\d+$/)
          .meta({
            description:
              'Base TeamPass server version (major.minor.patch) returned in the response body.',
            examples: ['3.2.1'],
          }),
        teampass_version_minor: z
          .string()
          .regex(/^\d+$/)
          .meta({
            description: 'Final TeamPass release revision component returned in the response body.',
            examples: ['2'],
          }),
      }),
    },
  },
}
export const ExtensionSettingsResponse = {
  description: 'Browser extension connection settings',
  content: {
    'application/json': {
      schema: z.object({
        extension_fqdn: z.string(),
        extension_key: z.string(),
        extension_url: z.string(),
        teampass_version: z
          .string()
          .regex(/^\d+\.\d+\.\d+\.\d+$/)
          .meta({
            description:
              'Complete TeamPass server release version, refreshed independently of authentication.',
            examples: ['3.2.1.2'],
          }),
        teampass_version_major: z
          .string()
          .regex(/^\d+\.\d+\.\d+$/)
          .meta({
            description: 'Base TeamPass server version (major.minor.patch).',
            examples: ['3.2.1'],
          }),
        teampass_version_minor: z
          .string()
          .regex(/^\d+$/)
          .meta({ description: 'Final TeamPass release revision component.', examples: ['2'] }),
      }),
    },
  },
}
export const BadRequestResponse = {
  description: 'Missing or invalid parameters',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const UnauthorizedResponse = {
  description: 'Missing, invalid or expired credentials/token',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const ForbiddenResponse = {
  description: 'Permission denied',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const NotFoundResponse = {
  description: 'Resource not found',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const MethodNotAllowedResponse = {
  description: 'HTTP method not supported for this endpoint (Allow header lists supported methods)',
  headers: { Allow: { schema: z.string() } },
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const ConflictResponse = {
  description: 'The resource changed while the request was being processed',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const UnprocessableEntityResponse = {
  description: 'Validation failed',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const InternalErrorResponse = {
  description: 'Internal server error',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const ApiDisabledResponse = {
  description: 'API disabled in TeamPass settings',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const RateLimitedResponse = {
  description: 'Rate limit exceeded (api_rate_limit_per_minute, per user and per IP)',
  headers: { 'Retry-After': { description: 'Seconds to wait before retrying', schema: z.int() } },
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const HttpsRequiredResponse = {
  description:
    'Request rejected because api_require_https is enabled and the request was sent over plain HTTP',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}

export const postAuthorizeHandler = defineHandler({
  form: z.object({ login: z.string(), password: z.string(), apikey: z.string() }),
  json: z.object({ login: z.string(), password: z.string(), apikey: z.string() }),
  response: z.object({
    token: z.string(),
    teampass_version: z
      .string()
      .regex(/^\d+\.\d+\.\d+\.\d+$/)
      .meta({
        description:
          'Complete TeamPass server release version returned in the response body, outside the JWT.',
        examples: ['3.2.1.2'],
      }),
    teampass_version_major: z
      .string()
      .regex(/^\d+\.\d+\.\d+$/)
      .meta({
        description:
          'Base TeamPass server version (major.minor.patch) returned in the response body.',
        examples: ['3.2.1'],
      }),
    teampass_version_minor: z
      .string()
      .regex(/^\d+$/)
      .meta({
        description: 'Final TeamPass release revision component returned in the response body.',
        examples: ['2'],
      }),
  }),
})

export const postAuthorizeTokenHandler = defineHandler({
  form: z.object({ login: z.string(), token: z.string().regex(/^[a-f0-9]{64}$/) }),
  json: z.object({ login: z.string(), token: z.string().regex(/^[a-f0-9]{64}$/) }),
  response: z.object({
    token: z.string(),
    teampass_version: z
      .string()
      .regex(/^\d+\.\d+\.\d+\.\d+$/)
      .meta({
        description:
          'Complete TeamPass server release version returned in the response body, outside the JWT.',
        examples: ['3.2.1.2'],
      }),
    teampass_version_major: z
      .string()
      .regex(/^\d+\.\d+\.\d+$/)
      .meta({
        description:
          'Base TeamPass server version (major.minor.patch) returned in the response body.',
        examples: ['3.2.1'],
      }),
    teampass_version_minor: z
      .string()
      .regex(/^\d+$/)
      .meta({
        description: 'Final TeamPass release revision component returned in the response body.',
        examples: ['2'],
      }),
  }),
})

export const postAuthLogoutHandler = defineHandler({
  response: z.object({ error: z.boolean().exactOptional(), message: z.string().exactOptional() }),
})

export const getItemGetHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    label: z.string().exactOptional(),
    description: z.string().exactOptional(),
    like: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1)]),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(500),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: z.array(ItemSchema),
})

export const getItemInFoldersHandler = defineHandler({
  query: z.object({
    folders: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(500),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: z.array(ItemSchema),
})

export const getItemFindByUrlHandler = defineHandler({
  query: z.object({ url: z.string() }),
  response: z.array(ItemSummarySchema),
})

export const getItemGetOtpHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    otp_code: z.string().exactOptional(),
    expires_in: z.int().exactOptional(),
    item_id: z.int().exactOptional(),
    algorithm: z.enum(['sha1', 'sha256', 'sha512']).exactOptional(),
    digits: z.union([z.literal(6), z.literal(8)]).exactOptional(),
    period: z.int().min(1).max(86400).exactOptional(),
  }),
})

export const getItemChangesHandler = defineHandler({
  query: z.object({
    since: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    ),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(200)
      .exactOptional(),
  }),
  response: z.object({
    cursor: z
      .int()
      .meta({ description: 'Cursor to store and send as `since` on the next call.' })
      .exactOptional(),
    has_more: z
      .boolean()
      .meta({ description: 'More changes are waiting: call again with the returned cursor.' })
      .exactOptional(),
    full_sync_required: z
      .boolean()
      .meta({
        description:
          'The cursor cannot be served. Rebuild the cache and adopt the returned cursor.',
      })
      .exactOptional(),
    changed: z.array(ItemSchema).exactOptional(),
    removed: z
      .array(
        z.object({
          id: z.int().exactOptional(),
          revision: z.int().exactOptional(),
          revision_changed_at: z
            .int()
            .meta({ description: 'Unix UTC timestamp in seconds of the winning journal revision.' })
            .exactOptional(),
          reason: z
            .enum(['deleted', 'purged', 'out_of_scope'])
            .meta({
              description:
                'deleted: soft deleted. purged: permanently removed. out_of_scope: still exists but no longer readable by the caller.',
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getItemAllTagsHandler = defineHandler({ response: z.array(z.string()) })

export const postItemCreateHandler = defineHandler({
  header: z.object({
    'idempotency-key': z
      .string()
      .regex(/^[!-~]+$/)
      .min(1)
      .max(128)
      .exactOptional(),
  }),
  json: ItemCreateBodySchema,
  response: CreatedResultSchema,
})

export const putItemUpdateHandler = defineHandler({
  json: ItemUpdateBodySchema,
  response: z.object({
    error: z.boolean().exactOptional(),
    message: z.string().exactOptional(),
    item_id: z.int().exactOptional(),
    revision: z
      .int()
      .meta({ description: 'Revision of the item after the update' })
      .exactOptional(),
    revision_changed_at: z
      .int()
      .nullable()
      .meta({
        description:
          'Unix UTC timestamp in seconds paired with the returned revision; null when the date is unknown.',
      })
      .exactOptional(),
  }),
})

export const deleteItemDeleteHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1),
    ),
    revision: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(4294967295),
      )
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .regex(/^[!-~]+$/)
      .min(1)
      .max(128)
      .exactOptional(),
  }),
  response: z.object({
    error: z.boolean().exactOptional(),
    message: z.string().exactOptional(),
    item_id: z.int().exactOptional(),
    revision: z
      .int()
      .meta({ description: 'Deletion revision exposed by item/changes' })
      .exactOptional(),
    revision_changed_at: z
      .int()
      .nullable()
      .meta({ description: 'Unix UTC timestamp paired with the deletion revision' })
      .exactOptional(),
  }),
})

export const getFolderListFoldersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(500),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: z.array(FolderNodeSchema),
})

export const getFolderWritableFoldersHandler = defineHandler({
  response: z.array(WritableFolderSchema),
})

export const postFolderCreateHandler = defineHandler({
  json: FolderCreateBodySchema,
  response: CreatedResultSchema,
})

export const putFolderUpdateHandler = defineHandler({
  json: FolderUpdateBodySchema,
  response: FolderUpdateResultSchema,
})

export const deleteFolderDeleteHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: FolderDeleteResultSchema,
})

export const getUserListHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(500),
      )
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getMiscRefreshExtensionSettingsHandler = defineHandler({
  response: z.object({
    extension_fqdn: z.string(),
    extension_key: z.string(),
    extension_url: z.string(),
    teampass_version: z
      .string()
      .regex(/^\d+\.\d+\.\d+\.\d+$/)
      .meta({
        description:
          'Complete TeamPass server release version, refreshed independently of authentication.',
        examples: ['3.2.1.2'],
      }),
    teampass_version_major: z
      .string()
      .regex(/^\d+\.\d+\.\d+$/)
      .meta({
        description: 'Base TeamPass server version (major.minor.patch).',
        examples: ['3.2.1'],
      }),
    teampass_version_minor: z
      .string()
      .regex(/^\d+$/)
      .meta({ description: 'Final TeamPass release revision component.', examples: ['2'] }),
  }),
})

export const postMiscRefreshExtensionSettingsHandler = defineHandler({
  response: z.object({
    extension_fqdn: z.string(),
    extension_key: z.string(),
    extension_url: z.string(),
    teampass_version: z
      .string()
      .regex(/^\d+\.\d+\.\d+\.\d+$/)
      .meta({
        description:
          'Complete TeamPass server release version, refreshed independently of authentication.',
        examples: ['3.2.1.2'],
      }),
    teampass_version_major: z
      .string()
      .regex(/^\d+\.\d+\.\d+$/)
      .meta({
        description: 'Base TeamPass server version (major.minor.patch).',
        examples: ['3.2.1'],
      }),
    teampass_version_minor: z
      .string()
      .regex(/^\d+$/)
      .meta({ description: 'Final TeamPass release revision component.', examples: ['2'] }),
  }),
})

export const postWebauthnCreateHandler = defineHandler({
  json: WebauthnCreateBodySchema,
  response: WebauthnCreatedCredentialSchema,
})

export const getWebauthnListHandler = defineHandler({
  query: z.object({
    rp_id: z.string().exactOptional(),
    item_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: z.array(WebauthnCredentialSchema),
})

export const postWebauthnAssertHandler = defineHandler({
  json: WebauthnAssertBodySchema,
  response: WebauthnAssertionSchema,
})

export const deleteWebauthnDeleteHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1),
    ),
  }),
  response: z.object({
    error: z.boolean().exactOptional(),
    id: z.int().exactOptional(),
    item_id: z.int().exactOptional(),
  }),
})

export const getOfflineVaultPolicyHandler = defineHandler({ response: OfflineVaultPolicySchema })

export const getSecureSendPolicyHandler = defineHandler({ response: SecureSendPolicySchema })

export const postSecureSendCreateHandler = defineHandler({
  json: SecureSendCreateBodySchema,
  response: SecureSendCreatedSchema,
})

export const getSecureSendListHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.array(SecureSendLinkSchema),
})

export const deleteSecureSendRevokeHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(2147483647),
    ),
  }),
  response: SecureSendRevokedSchema,
})

export const getOpenapiJsonHandler = defineHandler({ response: z.object({}) })

export const getDevicePairingCapabilitiesHandler = defineHandler({
  response: DevicePairingCapabilitiesSchema,
})

export const postDevicePairingCredentialStatusHandler = defineHandler({
  json: z.object({ token: z.string().regex(/^[a-f0-9]{64}$/) }),
  response: z.object({
    credential_id: z.int(),
    state: z.enum(['active', 'pending', 'suspended', 'invalidated']),
    reason: z
      .enum(['revoked', 'expired', 'access_removed', 'keys_changed', 'not_confirmed'])
      .nullable(),
    expires_at: z.int().nullable(),
    server_time: z.int(),
    server_url: z.url(),
  }),
})

export const postDevicePairingClaimHandler = defineHandler({
  json: DevicePairingClaimSchema,
  response: DevicePairingStateSchema,
})

export const postDevicePairingStatusHandler = defineHandler({
  json: DevicePairingProofSchema,
  response: DevicePairingStateSchema,
})

export const postDevicePairingConsumeHandler = defineHandler({
  json: DevicePairingProofSchema,
  response: DevicePairingStateSchema,
})
