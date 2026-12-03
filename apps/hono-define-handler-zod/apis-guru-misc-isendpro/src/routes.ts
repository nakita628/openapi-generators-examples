import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ComptageReponseEtatEtatSchema = z.object({
  nb_caractere: z.string().meta({ description: 'nombre de caractères' }).exactOptional(),
  nb_sms: z.string().meta({ description: 'nombre de sms nécessaires' }).exactOptional(),
  tel: z.string().meta({ description: 'numéro de téléphone' }).exactOptional(),
})

export type ComptageReponseEtatEtat = z.infer<typeof ComptageReponseEtatEtatSchema>

export const ComptageReponseEtatSchema = z.object({
  etat: z.array(ComptageReponseEtatEtatSchema).exactOptional(),
})

export type ComptageReponseEtat = z.infer<typeof ComptageReponseEtatSchema>

export const ComptageReponseSchema = z.object({ etat: ComptageReponseEtatSchema.exactOptional() })

export type ComptageReponse = z.infer<typeof ComptageReponseSchema>

export const ComptageRequestSchema = z
  .object({
    comptage: z.literal('1').default('1'),
    date_envoi: z
      .string()
      .meta({
        description:
          "Date d'envoi au format YYYY-MM-DD hh:mm . Ce paramètre est optionnel, si il est omis l'envoi est réalisé immédiatement.",
      })
      .exactOptional(),
    emetteur: z
      .string()
      .meta({
        description:
          "- L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères.\n\n- Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace.\n\n- Il ne peut pas comporter uniquement des chiffres. \n\n- Pour la modification de l'émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d'ajouter en fin de message le texte \"STOP XXXXX\". De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.\n",
      })
      .exactOptional(),
    gmt_zone: z
      .enum([
        'Pacific/Midway',
        'America/Adak',
        'Etc/GMT+10',
        'Pacific/Marquesas',
        'Pacific/Gambier',
        'America/Anchorage',
        'America/Ensenada',
        'Etc/GMT+8',
        'America/Los_Angeles',
        'America/Denver',
        'America/Chihuahua',
        'America/Dawson_Creek',
        'America/Belize',
        'America/Cancun',
        'Chile/EasterIsland',
        'America/Chicago',
        'America/New_York',
        'America/Havana',
        'America/Bogota',
        'America/Caracas',
        'America/Santiago',
        'America/La_Paz',
        'Atlantic/Stanley',
        'America/Campo_Grande',
        'America/Goose_Bay',
        'America/Glace_Bay',
        'America/St_Johns',
        'America/Araguaina',
        'America/Montevideo',
        'America/Miquelon',
        'America/Godthab',
        'America/Argentina/Buenos_Aires',
        'America/Sao_Paulo',
        'America/Noronha',
        'Atlantic/Cape_Verde',
        'Atlantic/Azores',
        'Europe/Belfast',
        'Europe/Dublin',
        'Europe/Lisbon',
        'Europe/London',
        'Africa/Abidjan',
        'Europe/Amsterdam',
        'Europe/Belgrade',
        'Europe/Brussels',
        'Africa/Algiers',
        'Africa/Windhoek',
        'Asia/Beirut',
        'Africa/Cairo',
        'Asia/Gaza',
        'Africa/Blantyre',
        'Asia/Jerusalem',
        'Europe/Minsk',
        'Asia/Damascus',
        'Europe/Moscow',
        'Africa/Addis_Ababa',
        'Asia/Tehran',
        'Asia/Dubai',
        'Asia/Yerevan',
        'Asia/Kabul',
        'Asia/Yekaterinburg',
        'Asia/Tashkent',
        'Asia/Kolkata',
        'Asia/Katmandu',
        'Asia/Dhaka',
        'Asia/Novosibirsk',
        'Asia/Rangoon',
        'Asia/Bangkok',
        'Asia/Krasnoyarsk',
        'Asia/Hong_Kong',
        'Asia/Irkutsk',
        'Australia/Perth',
        'Australia/Eucla',
        'Asia/Tokyo',
        'Asia/Seoul',
        'Asia/Yakutsk',
        'Australia/Adelaide',
        'Australia/Darwin',
        'Australia/Brisbane',
        'Australia/Hobart',
        'Asia/Vladivostok',
        'Australia/Lord_Howe',
        'Etc/GMT-11',
        'Asia/Magadan',
        'Pacific/Norfolk',
        'Asia/Anadyr',
        'Pacific/Auckland',
        'Etc/GMT-12',
        'Pacific/Chatham',
        'Pacific/Tongatapu',
        'Pacific/Kiritimati',
      ])
      .meta({ description: "Fuseau horaire de la date d'envoi" })
      .exactOptional(),
    keyid: z.string().meta({ description: 'Clé API' }),
    nostop: z
      .string()
      .meta({
        description:
          'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
      })
      .exactOptional(),
    num: z
      .string()
      .meta({
        description:
          'Numero de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
      }),
    numAzur: z.literal('1').exactOptional(),
    sms: z
      .string()
      .meta({
        description:
          "Message à envoyer aux destinataires. Le message doit être encodé au format utf-8 et ne contenir que des caractères existant dans l'alphabet GSM. Il est également possible d'envoyer (à l'étranger uniquement) des SMS en UCS-2, cf paramètre ucs2 pour plus de détails.",
      }),
    smslong: z
      .literal('999')
      .default('999')
      .meta({
        description:
          'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué\nde plusieurs SMS.\nIl est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918\ncaractères par message.\nPour des raisons technique, la limite par SMS concaténé étant de 153 caractères.\nEn cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères\ndu « STOP SMS ».\nPour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999"\n',
      })
      .exactOptional(),
    tracker: z
      .string()
      .meta({
        description:
          'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
      })
      .exactOptional(),
    ucs2: z
      .string()
      .meta({
        description:
          'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur\nles numéros hors France métropolitaine.\nPour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1"\nDu fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu\ndes 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.\n',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        comptage: '1',
        emetteur: 'iSendPro',
        keyid: 'VOTRE_KEYID',
        num: '0600123456',
        sms: 'Bonjour! Bienvenue sur iSendPro!',
      },
    ],
  })

export type ComptageRequest = z.infer<typeof ComptageRequestSchema>

export const CreditResponseEtatSchema = z.object({
  credit: z.number().meta({ description: 'Montant du crédit restant' }).exactOptional(),
  quantite: z
    .string()
    .meta({ description: 'Equivalence du crédit en nombre de SMS vers la France Métropolitaine.' })
    .exactOptional(),
})

export type CreditResponseEtat = z.infer<typeof CreditResponseEtatSchema>

export const CreditResponseSchema = z.object({ etat: CreditResponseEtatSchema.exactOptional() })

export type CreditResponse = z.infer<typeof CreditResponseSchema>

export const ErreurEtatEtatSchema = z.object({
  code: z
    .string()
    .meta({
      description: 'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
    })
    .exactOptional(),
  message: z.string().meta({ description: 'Libellé associé au code de retour' }).exactOptional(),
})

export type ErreurEtatEtat = z.infer<typeof ErreurEtatEtatSchema>

export const ErreurEtatSchema = z.object({ etat: z.array(ErreurEtatEtatSchema).exactOptional() })

export type ErreurEtat = z.infer<typeof ErreurEtatSchema>

export const ErreurSchema = z.object({ etat: ErreurEtatSchema.exactOptional() })

export type Erreur = z.infer<typeof ErreurSchema>

export const HLRReponseEtatEtatSchema = z.object({
  operateur: z.string().meta({ description: 'Opérateur associé (si numéro valide)' }),
  tel: z.string().meta({ description: 'Numero de téléphone concerné' }),
})

export type HLRReponseEtatEtat = z.infer<typeof HLRReponseEtatEtatSchema>

export const HLRReponseEtatSchema = z.object({
  etat: z.array(HLRReponseEtatEtatSchema).meta({ description: 'liste des retours' }),
})

export type HLRReponseEtat = z.infer<typeof HLRReponseEtatSchema>

export const HLRReponseSchema = z.object({ etat: HLRReponseEtatSchema.exactOptional() })

export type HLRReponse = z.infer<typeof HLRReponseSchema>

export const HLRrequestSchema = z
  .object({
    getHLR: z.literal('1').default('1').meta({ description: 'Doit valoir "1"' }),
    keyid: z.string().meta({ description: 'Clé API' }),
    num: z
      .array(
        z.string().meta({ description: 'numéro au format national français ou international' }),
      )
      .meta({ description: 'liste de numéros de téléphone' }),
  })
  .meta({ examples: [{ getHLR: '1', keyid: 'VOTRE_KEYID', num: ['06123456789', '06345687899'] }] })

export type HLRrequest = z.infer<typeof HLRrequestSchema>

export const LISTENOIREReponseEtatEtatSchema = z.object({
  listeNoire: z.string().meta({ description: 'Doit valoir "OK"' }),
  tel: z
    .string()
    .meta({
      description:
        'Numéro de téléphone à placer en liste noire. Format national Français ou international.',
    }),
})

export type LISTENOIREReponseEtatEtat = z.infer<typeof LISTENOIREReponseEtatEtatSchema>

export const LISTENOIREReponseEtatSchema = z.object({
  etat: z.array(LISTENOIREReponseEtatEtatSchema),
})

export type LISTENOIREReponseEtat = z.infer<typeof LISTENOIREReponseEtatSchema>

export const LISTENOIREReponseSchema = z.object({
  etat: LISTENOIREReponseEtatSchema.exactOptional(),
})

export type LISTENOIREReponse = z.infer<typeof LISTENOIREReponseSchema>

export const REPERTOIREcreatereponseEtatEtatSchema = z.object({
  code: z
    .string()
    .meta({
      description: 'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
    }),
  message: z.string().meta({ description: 'Libellé associé au code retour.' }).exactOptional(),
  repertoireId: z
    .string()
    .meta({ description: 'repertoireId du repertoire crée.' })
    .exactOptional(),
})

export type REPERTOIREcreatereponseEtatEtat = z.infer<typeof REPERTOIREcreatereponseEtatEtatSchema>

export const REPERTOIREcreatereponseEtatSchema = z.object({
  etat: z.array(REPERTOIREcreatereponseEtatEtatSchema).exactOptional(),
})

export type REPERTOIREcreatereponseEtat = z.infer<typeof REPERTOIREcreatereponseEtatSchema>

export const REPERTOIREcreatereponseSchema = z.object({
  etat: REPERTOIREcreatereponseEtatSchema.exactOptional(),
})

export type REPERTOIREcreatereponse = z.infer<typeof REPERTOIREcreatereponseSchema>

export const REPERTOIREcreaterequestSchema = z
  .object({
    keyid: z.string().meta({ description: 'Clé API' }),
    repertoireEdit: z
      .literal('create')
      .default('create')
      .meta({ description: 'Action à réaliser doit valoir "create" ici.' }),
    repertoireNom: z.string().meta({ description: 'Nom du répertoire (libellé) à créer' }),
  })
  .meta({
    examples: [
      { keyid: 'VOTRE_KEYID', repertoireEdit: 'create', repertoireNom: 'Repertoire de test' },
    ],
  })

export type REPERTOIREcreaterequest = z.infer<typeof REPERTOIREcreaterequestSchema>

export const REPERTOIREmodifreponseEtatEtatSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
      }),
    message: z.string().meta({ description: 'Libellé associé au code retour.' }).exactOptional(),
    repertoireId: z
      .string()
      .meta({ description: "repertoireId passé en argument lors de l'appel" })
      .exactOptional(),
    tel: z.string().meta({ description: 'Numéro de téléphone' }).exactOptional(),
  })
  .meta({
    description: 'Tableau de code retour. Si succès, un code retour distinct par numéro soumis.',
  })

export type REPERTOIREmodifreponseEtatEtat = z.infer<typeof REPERTOIREmodifreponseEtatEtatSchema>

export const REPERTOIREmodifreponseEtatSchema = z.object({
  etat: z.array(REPERTOIREmodifreponseEtatEtatSchema).exactOptional(),
})

export type REPERTOIREmodifreponseEtat = z.infer<typeof REPERTOIREmodifreponseEtatSchema>

export const REPERTOIREmodifreponseSchema = z.object({
  etat: REPERTOIREmodifreponseEtatSchema.exactOptional(),
})

export type REPERTOIREmodifreponse = z.infer<typeof REPERTOIREmodifreponseSchema>

export const REPERTOIREmodifrequestSchema = z
  .object({
    champ1: z
      .array(z.string().meta({ description: 'Nom des contacts' }))
      .meta({ description: 'Noms des contact' })
      .exactOptional(),
    champ10: z
      .array(z.string().meta({ description: 'Champ I' }))
      .meta({ description: 'Champs I des contacts' })
      .exactOptional(),
    champ11: z
      .array(z.string().meta({ description: 'Champ J' }))
      .meta({ description: 'Champs J des contacts' })
      .exactOptional(),
    champ12: z
      .array(z.string().meta({ description: 'Champ K' }))
      .meta({ description: 'Champs K des contacts' })
      .exactOptional(),
    champ13: z
      .array(z.string().meta({ description: 'Champ L' }))
      .meta({ description: 'Champs L des contacts' })
      .exactOptional(),
    champ14: z
      .array(z.string().meta({ description: 'Champ M' }))
      .meta({ description: 'Champs M des contacts' })
      .exactOptional(),
    champ15: z
      .array(z.string().meta({ description: 'Champ N' }))
      .meta({ description: 'Champs N des contacts' })
      .exactOptional(),
    champ16: z
      .array(z.string().meta({ description: 'Champ O' }))
      .meta({ description: 'Champs O des contacts' })
      .exactOptional(),
    champ17: z
      .array(z.string().meta({ description: 'Champ P' }))
      .meta({ description: 'Champs P des contacts' })
      .exactOptional(),
    champ18: z
      .array(z.string().meta({ description: 'Champ Q' }))
      .meta({ description: 'Champs Q des contacts' })
      .exactOptional(),
    champ19: z
      .array(z.string().meta({ description: 'Champ R' }))
      .meta({ description: 'Champs R des contacts' })
      .exactOptional(),
    champ2: z
      .array(z.string().meta({ description: 'Champ A' }))
      .meta({ description: 'Champs A des contacts' })
      .exactOptional(),
    champ20: z
      .array(z.string().meta({ description: 'Champ S' }))
      .meta({ description: 'Champs S des contacts' })
      .exactOptional(),
    champ21: z
      .array(z.string().meta({ description: 'Champ T' }))
      .meta({ description: 'Champs T des contacts' })
      .exactOptional(),
    champ22: z
      .array(z.string().meta({ description: 'Champ U' }))
      .meta({ description: 'Champs U des contacts' })
      .exactOptional(),
    champ23: z
      .array(z.string().meta({ description: 'Champ V' }))
      .meta({ description: 'Champs V des contacts' })
      .exactOptional(),
    champ24: z
      .array(z.string().meta({ description: 'Champ W' }))
      .meta({ description: 'Champs W des contacts' })
      .exactOptional(),
    champ25: z
      .array(z.string().meta({ description: 'Champ X' }))
      .meta({ description: 'Champs X des contacts' })
      .exactOptional(),
    champ26: z
      .array(z.string().meta({ description: 'Champ Y' }))
      .meta({ description: 'Champs Y des contacts' })
      .exactOptional(),
    champ27: z
      .array(z.string().meta({ description: 'Champ Z' }))
      .meta({ description: 'Champs Z des contacts' })
      .exactOptional(),
    champ3: z
      .array(z.string().meta({ description: 'Champ B' }))
      .meta({ description: 'Champs B des contacts' })
      .exactOptional(),
    champ4: z
      .array(z.string().meta({ description: 'Champ C' }))
      .meta({ description: 'Champs C des contacts' })
      .exactOptional(),
    champ5: z
      .array(z.string().meta({ description: 'Champ D' }))
      .meta({ description: 'Champs D des contacts' })
      .exactOptional(),
    champ6: z
      .array(z.string().meta({ description: 'Champ E' }))
      .meta({ description: 'Champs E des contacts' })
      .exactOptional(),
    champ7: z
      .array(z.string().meta({ description: 'Champ F' }))
      .meta({ description: 'Champs F des contacts' })
      .exactOptional(),
    champ8: z
      .array(z.string().meta({ description: 'Champ G' }))
      .meta({ description: 'Champs G des contacts' })
      .exactOptional(),
    champ9: z
      .array(z.string().meta({ description: 'Champ H' }))
      .meta({ description: 'Champs H des contacts' })
      .exactOptional(),
    keyid: z.string().meta({ description: 'Clé API' }),
    num: z
      .array(
        z.string().meta({ description: 'Numéro de téléphone au format national ou international' }),
      )
      .meta({ description: 'liste des numéros des téléphone à ajouter ou supprimer' }),
    repertoireEdit: z
      .enum(['add', 'del'])
      .meta({
        description:
          'action à réaliser, "add" pour l\'ajout de numéros, "del" pour la suppression de numéros',
      }),
    repertoireId: z.string().meta({ description: 'repertoireId du répertoire cible' }),
  })
  .meta({
    examples: [
      {
        keyid: 'VOTRE_KEYID',
        num: ['06123456789', '07123456789'],
        repertoireEdit: 'add',
        repertoireId: 'VOTRE_REPERTOIRE_ID',
      },
    ],
  })

export type REPERTOIREmodifrequest = z.infer<typeof REPERTOIREmodifrequestSchema>

export const SMSReponseEtatEtatSchema = z.object({
  code: z
    .int()
    .meta({
      description: 'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
    })
    .exactOptional(),
  message: z.string().meta({ description: 'Libellé associé au code de retour' }).exactOptional(),
  smslong: z.string().meta({ description: 'Nombre de SMS longs facturés' }).exactOptional(),
  tel: z.string().meta({ description: 'Numero de téléphone concerné' }).exactOptional(),
})

export type SMSReponseEtatEtat = z.infer<typeof SMSReponseEtatEtatSchema>

export const SMSReponseEtatSchema = z.object({
  etat: z.array(SMSReponseEtatEtatSchema).exactOptional(),
})

export type SMSReponseEtat = z.infer<typeof SMSReponseEtatSchema>

export const SMSReponseSchema = z.object({ etat: SMSReponseEtatSchema.exactOptional() })

export type SMSReponse = z.infer<typeof SMSReponseSchema>

export const SMSRequestSchema = z
  .object({
    date_envoi: z
      .string()
      .meta({ description: "Paramètre optionnel, date d'envoi au format YYYY-MM-DD hh:mm" })
      .exactOptional(),
    emetteur: z
      .string()
      .meta({
        description:
          "L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères. Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace. Il ne peut pas comporter uniquement des chiffres. Pour la modification de l’émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d’ajouter en fin de message le texte suivant : STOP XXXXX De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.",
      })
      .exactOptional(),
    gmt_zone: z
      .enum([
        'Pacific/Midway',
        'America/Adak',
        'Etc/GMT+10',
        'Pacific/Marquesas',
        'Pacific/Gambier',
        'America/Anchorage',
        'America/Ensenada',
        'Etc/GMT+8',
        'America/Los_Angeles',
        'America/Denver',
        'America/Chihuahua',
        'America/Dawson_Creek',
        'America/Belize',
        'America/Cancun',
        'Chile/EasterIsland',
        'America/Chicago',
        'America/New_York',
        'America/Havana',
        'America/Bogota',
        'America/Caracas',
        'America/Santiago',
        'America/La_Paz',
        'Atlantic/Stanley',
        'America/Campo_Grande',
        'America/Goose_Bay',
        'America/Glace_Bay',
        'America/St_Johns',
        'America/Araguaina',
        'America/Montevideo',
        'America/Miquelon',
        'America/Godthab',
        'America/Argentina/Buenos_Aires',
        'America/Sao_Paulo',
        'America/Noronha',
        'Atlantic/Cape_Verde',
        'Atlantic/Azores',
        'Europe/Belfast',
        'Europe/Dublin',
        'Europe/Lisbon',
        'Europe/London',
        'Africa/Abidjan',
        'Europe/Amsterdam',
        'Europe/Belgrade',
        'Europe/Brussels',
        'Africa/Algiers',
        'Africa/Windhoek',
        'Asia/Beirut',
        'Africa/Cairo',
        'Asia/Gaza',
        'Africa/Blantyre',
        'Asia/Jerusalem',
        'Europe/Minsk',
        'Asia/Damascus',
        'Europe/Moscow',
        'Africa/Addis_Ababa',
        'Asia/Tehran',
        'Asia/Dubai',
        'Asia/Yerevan',
        'Asia/Kabul',
        'Asia/Yekaterinburg',
        'Asia/Tashkent',
        'Asia/Kolkata',
        'Asia/Katmandu',
        'Asia/Dhaka',
        'Asia/Novosibirsk',
        'Asia/Rangoon',
        'Asia/Bangkok',
        'Asia/Krasnoyarsk',
        'Asia/Hong_Kong',
        'Asia/Irkutsk',
        'Australia/Perth',
        'Australia/Eucla',
        'Asia/Tokyo',
        'Asia/Seoul',
        'Asia/Yakutsk',
        'Australia/Adelaide',
        'Australia/Darwin',
        'Australia/Brisbane',
        'Australia/Hobart',
        'Asia/Vladivostok',
        'Australia/Lord_Howe',
        'Etc/GMT-11',
        'Asia/Magadan',
        'Pacific/Norfolk',
        'Asia/Anadyr',
        'Pacific/Auckland',
        'Etc/GMT-12',
        'Pacific/Chatham',
        'Pacific/Tongatapu',
        'Pacific/Kiritimati',
      ])
      .meta({ description: "Fuseau horaire de la date d'envoi" })
      .exactOptional(),
    keyid: z.string().meta({ description: 'Clé API' }),
    nostop: z
      .string()
      .meta({
        description:
          'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
      })
      .exactOptional(),
    num: z.array(
      z
        .string()
        .meta({
          description:
            'Numeros de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
        }),
    ),
    numAzur: z.literal('1').exactOptional(),
    repertoireId: z.string().meta({ description: 'Id du repertoire' }).exactOptional(),
    sms: z.array(
      z
        .string()
        .meta({
          description:
            'Message à envoyer aux destinataires. Il peut y avoir un seul message ou 1 message par destintaire différent.',
        }),
    ),
    smslong: z
      .string()
      .meta({
        description:
          'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué de plusieurs SMS. Il est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918 caractères par message. Pour des raisons technique, la limite par SMS concaténé étant de 153 caractères. En cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères du « STOP SMS ». Pour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999" ',
      })
      .exactOptional(),
    tracker: z
      .array(
        z
          .string()
          .meta({
            description:
              'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
          }),
      )
      .exactOptional(),
    ucs2: z
      .string()
      .meta({
        description:
          'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur les numéros hors France métropolitaine. Pour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1" Du fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu des 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        emetteur: 'iSendPro',
        keyid: 'VOTRE_KEYID',
        num: ['0600123456', '0612345678'],
        sms: 'Bonjour! Bienvenue sur iSendPro!',
      },
    ],
  })

export type SMSRequest = z.infer<typeof SMSRequestSchema>

export const ShortlinkRequestSchema = z.object({ keyid: z.string(), shortlink: z.string() })

export type ShortlinkRequest = z.infer<typeof ShortlinkRequestSchema>

export const ShortlinkResponseSchema = z.object({
  etat: z
    .object({
      etat: z
        .array(
          z.object({
            code: z.number().exactOptional(),
            message: z.string().exactOptional(),
            shortlink: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
})

export type ShortlinkResponse = z.infer<typeof ShortlinkResponseSchema>

export const SmsUniqueRequestSchema = z
  .object({
    date_envoi: z
      .string()
      .meta({
        description:
          "Date d'envoi au format YYYY-MM-DD hh:mm . Ce paramètre est optionnel, si il est omis l'envoi est réalisé immédiatement.",
      })
      .exactOptional(),
    emetteur: z
      .string()
      .meta({
        description:
          "- L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères.\n\n- Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace.\n\n- Il ne peut pas comporter uniquement des chiffres. \n\n- Pour la modification de l'émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d'ajouter en fin de message le texte \"STOP XXXXX\". De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.\n",
      })
      .exactOptional(),
    gmt_zone: z
      .enum([
        'Pacific/Midway',
        'America/Adak',
        'Etc/GMT+10',
        'Pacific/Marquesas',
        'Pacific/Gambier',
        'America/Anchorage',
        'America/Ensenada',
        'Etc/GMT+8',
        'America/Los_Angeles',
        'America/Denver',
        'America/Chihuahua',
        'America/Dawson_Creek',
        'America/Belize',
        'America/Cancun',
        'Chile/EasterIsland',
        'America/Chicago',
        'America/New_York',
        'America/Havana',
        'America/Bogota',
        'America/Caracas',
        'America/Santiago',
        'America/La_Paz',
        'Atlantic/Stanley',
        'America/Campo_Grande',
        'America/Goose_Bay',
        'America/Glace_Bay',
        'America/St_Johns',
        'America/Araguaina',
        'America/Montevideo',
        'America/Miquelon',
        'America/Godthab',
        'America/Argentina/Buenos_Aires',
        'America/Sao_Paulo',
        'America/Noronha',
        'Atlantic/Cape_Verde',
        'Atlantic/Azores',
        'Europe/Belfast',
        'Europe/Dublin',
        'Europe/Lisbon',
        'Europe/London',
        'Africa/Abidjan',
        'Europe/Amsterdam',
        'Europe/Belgrade',
        'Europe/Brussels',
        'Africa/Algiers',
        'Africa/Windhoek',
        'Asia/Beirut',
        'Africa/Cairo',
        'Asia/Gaza',
        'Africa/Blantyre',
        'Asia/Jerusalem',
        'Europe/Minsk',
        'Asia/Damascus',
        'Europe/Moscow',
        'Africa/Addis_Ababa',
        'Asia/Tehran',
        'Asia/Dubai',
        'Asia/Yerevan',
        'Asia/Kabul',
        'Asia/Yekaterinburg',
        'Asia/Tashkent',
        'Asia/Kolkata',
        'Asia/Katmandu',
        'Asia/Dhaka',
        'Asia/Novosibirsk',
        'Asia/Rangoon',
        'Asia/Bangkok',
        'Asia/Krasnoyarsk',
        'Asia/Hong_Kong',
        'Asia/Irkutsk',
        'Australia/Perth',
        'Australia/Eucla',
        'Asia/Tokyo',
        'Asia/Seoul',
        'Asia/Yakutsk',
        'Australia/Adelaide',
        'Australia/Darwin',
        'Australia/Brisbane',
        'Australia/Hobart',
        'Asia/Vladivostok',
        'Australia/Lord_Howe',
        'Etc/GMT-11',
        'Asia/Magadan',
        'Pacific/Norfolk',
        'Asia/Anadyr',
        'Pacific/Auckland',
        'Etc/GMT-12',
        'Pacific/Chatham',
        'Pacific/Tongatapu',
        'Pacific/Kiritimati',
      ])
      .meta({ description: "Fuseau horaire de la date d'envoi" })
      .exactOptional(),
    keyid: z.string().meta({ description: 'Clé API' }),
    nostop: z
      .string()
      .meta({
        description:
          'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
      })
      .exactOptional(),
    num: z
      .string()
      .meta({
        description:
          'Numero de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
      }),
    numAzur: z.literal('1').exactOptional(),
    sms: z
      .string()
      .meta({
        description:
          "Message à envoyer aux destinataires. Le message doit être encodé au format utf-8 et ne contenir que des caractères existant dans l'alphabet GSM. Il est également possible d'envoyer (à l'étranger uniquement) des SMS en UCS-2, cf paramètre ucs2 pour plus de détails.",
      }),
    smslong: z
      .string()
      .meta({
        description:
          'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué\nde plusieurs SMS.\nIl est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918\ncaractères par message.\nPour des raisons technique, la limite par SMS concaténé étant de 153 caractères.\nEn cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères\ndu « STOP SMS ».\nPour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999"\n',
      })
      .exactOptional(),
    tracker: z
      .string()
      .meta({
        description:
          'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
      })
      .exactOptional(),
    ucs2: z
      .string()
      .meta({
        description:
          'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur\nles numéros hors France métropolitaine.\nPour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1"\nDu fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu\ndes 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.\n',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        emetteur: 'iSendPro',
        keyid: 'VOTRE_KEYID',
        num: '0600123456',
        sms: 'Bonjour! Bienvenue sur iSendPro!',
      },
    ],
  })

export type SmsUniqueRequest = z.infer<typeof SmsUniqueRequestSchema>

export const SubaccountAddRequestSchema = z.object({
  keyid: z.string(),
  subAccountEdit: z.literal('addAccount'),
  subAccountLogin: z.string(),
  subAccountPassword: z.string(),
})

export type SubaccountAddRequest = z.infer<typeof SubaccountAddRequestSchema>

export const SubaccountAddResponseSchema = z.object({
  etat: z
    .object({
      etat: z
        .array(
          z.object({
            code: z.number().exactOptional(),
            message: z.string().exactOptional(),
            subAccountId: z.string().exactOptional(),
            subAccountKeyId: z.string().exactOptional(),
            subAccountLogin: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
})

export type SubaccountAddResponse = z.infer<typeof SubaccountAddResponseSchema>

export const SubaccountRequestSchema = z.object({
  keyid: z.string().meta({ description: 'Clé API' }),
  subAccountAddCredit: z
    .string()
    .meta({ description: 'montant du crédit à ajouter' })
    .exactOptional(),
  subAccountCountryCode: z.string().exactOptional(),
  subAccountEdit: z
    .enum(['setPrice', 'addCredit', 'setRestriction'])
    .meta({
      description:
        'action à réaliser soit setPrice pour définir un prix ou addCredit pour ajouter du credit ou setRestriction modifier la restriction stop /',
    }),
  subAccountKeyId: z.string().meta({ description: 'keyid du sous-compte' }).exactOptional(),
  subAccountPrice: z.string().exactOptional(),
  subAccountRestrictionStop: z.enum(['0', '1']).exactOptional(),
  subAccountRestrictionTime: z.enum(['0', '1']).exactOptional(),
})

export type SubaccountRequest = z.infer<typeof SubaccountRequestSchema>

export const SubaccountResponseSchema = z.object({
  etat: z
    .object({
      etat: z
        .array(
          z.object({
            code: z.string().exactOptional(),
            message: z.string().exactOptional(),
            subAccountId: z.string().exactOptional(),
            subAccountKeyid: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
})

export type SubaccountResponse = z.infer<typeof SubaccountResponseSchema>

export const getCampagneHandler = defineHandler({
  query: z.object({
    keyid: z.string(),
    rapportCampagne: z.literal('1'),
    date_deb: z.string(),
    date_fin: z.string(),
  }),
  response: z.file(),
})

export const postComptageHandler = defineHandler({
  json: ComptageRequestSchema,
  response: ComptageReponseSchema,
})

export const getCreditHandler = defineHandler({
  query: z.object({ keyid: z.string(), credit: z.enum(['1', '2']) }),
  response: CreditResponseSchema,
})

export const postDellistenoireHandler = defineHandler({
  query: z.object({ keyid: z.string(), delListeNoire: z.literal('1'), num: z.string() }),
  response: LISTENOIREReponseSchema,
})

export const postGetlistenoireHandler = defineHandler({
  query: z.object({ keyid: z.string(), getListeNoire: z.literal('1') }),
  response: z.file(),
})

export const postHlrHandler = defineHandler({ json: HLRrequestSchema, response: HLRReponseSchema })

export const putRepertoireHandler = defineHandler({
  json: REPERTOIREmodifrequestSchema,
  response: REPERTOIREmodifreponseSchema,
})

export const postRepertoireHandler = defineHandler({
  json: REPERTOIREcreaterequestSchema,
  response: REPERTOIREcreatereponseSchema,
})

export const postSetlistenoireHandler = defineHandler({
  query: z.object({ keyid: z.string(), setlisteNoire: z.literal('1'), num: z.string() }),
  response: LISTENOIREReponseSchema,
})

export const postShortlinkHandler = defineHandler({
  json: ShortlinkRequestSchema,
  response: ShortlinkResponseSchema,
})

export const postSmsHandler = defineHandler({
  json: SmsUniqueRequestSchema,
  response: SMSReponseSchema,
})

export const postSmsmultiHandler = defineHandler({
  json: SMSRequestSchema,
  response: SMSReponseSchema,
})

export const putSubaccountHandler = defineHandler({
  json: SubaccountRequestSchema,
  response: SubaccountResponseSchema,
})

export const postSubaccountHandler = defineHandler({
  json: SubaccountAddRequestSchema,
  response: SubaccountAddResponseSchema,
})
