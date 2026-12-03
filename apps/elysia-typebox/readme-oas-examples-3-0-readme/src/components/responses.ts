import { t } from 'elysia'
import {
  ErrorAPIKEYEMPTYSchema,
  ErrorAPIKEYMISMATCHSchema,
  ErrorAPIKEYNOTFOUNDSchema,
  ErrorAPPLYINVALIDEMAILSchema,
  ErrorAPPLYINVALIDJOBSchema,
  ErrorAPPLYINVALIDNAMESchema,
  ErrorCATEGORYINVALIDSchema,
  ErrorCATEGORYNOTFOUNDSchema,
  ErrorCHANGELOGINVALIDSchema,
  ErrorCHANGELOGNOTFOUNDSchema,
  ErrorCUSTOMPAGEINVALIDSchema,
  ErrorCUSTOMPAGENOTFOUNDSchema,
  ErrorDOCINVALIDSchema,
  ErrorDOCNOTFOUNDSchema,
  ErrorENDPOINTNOTFOUNDSchema,
  ErrorINTERNALERRORSchema,
  ErrorPROJECTNEEDSSTAGINGSchema,
  ErrorPROJECTNOTFOUNDSchema,
  ErrorRATELIMITEDSchema,
  ErrorREGISTRYINVALIDSchema,
  ErrorREGISTRYNOTFOUNDSchema,
  ErrorSPECFILEEMPTYSchema,
  ErrorSPECIDDUPLICATESchema,
  ErrorSPECIDINVALIDSchema,
  ErrorSPECINVALIDSCHEMASchema,
  ErrorSPECINVALIDSchema,
  ErrorSPECNOTFOUNDSchema,
  ErrorSPECTIMEOUTSchema,
  ErrorSPECVERSIONNOTFOUNDSchema,
  ErrorUNEXPECTEDERRORSchema,
  ErrorVERSIONCANTDEMOTESTABLESchema,
  ErrorVERSIONCANTREMOVESTABLESchema,
  ErrorVERSIONDUPLICATESchema,
  ErrorVERSIONEMPTYSchema,
  ErrorVERSIONFORKEMPTYSchema,
  ErrorVERSIONFORKNOTFOUNDSchema,
  ErrorVERSIONINVALIDSchema,
  ErrorVERSIONNOTFOUNDSchema,
} from './schemas'

export const AuthForbiddenResponseSchema = ErrorAPIKEYMISMATCHSchema

export const AuthUnauthorizedResponseSchema = t.Union([
  ErrorAPIKEYEMPTYSchema,
  ErrorAPIKEYNOTFOUNDSchema,
])

export const ErrorAPIKEYEMPTYResponseSchema = ErrorAPIKEYEMPTYSchema

export const ErrorAPIKEYMISMATCHResponseSchema = ErrorAPIKEYMISMATCHSchema

export const ErrorAPIKEYNOTFOUNDResponseSchema = ErrorAPIKEYNOTFOUNDSchema

export const ErrorAPPLYINVALIDEMAILResponseSchema = ErrorAPPLYINVALIDEMAILSchema

export const ErrorAPPLYINVALIDJOBResponseSchema = ErrorAPPLYINVALIDJOBSchema

export const ErrorAPPLYINVALIDNAMEResponseSchema = ErrorAPPLYINVALIDNAMESchema

export const ErrorCATEGORYINVALIDResponseSchema = ErrorCATEGORYINVALIDSchema

export const ErrorCATEGORYNOTFOUNDResponseSchema = ErrorCATEGORYNOTFOUNDSchema

export const ErrorCHANGELOGINVALIDResponseSchema = ErrorCHANGELOGINVALIDSchema

export const ErrorCHANGELOGNOTFOUNDResponseSchema = ErrorCHANGELOGNOTFOUNDSchema

export const ErrorCUSTOMPAGEINVALIDResponseSchema = ErrorCUSTOMPAGEINVALIDSchema

export const ErrorCUSTOMPAGENOTFOUNDResponseSchema = ErrorCUSTOMPAGENOTFOUNDSchema

export const ErrorDOCINVALIDResponseSchema = ErrorDOCINVALIDSchema

export const ErrorDOCNOTFOUNDResponseSchema = ErrorDOCNOTFOUNDSchema

export const ErrorENDPOINTNOTFOUNDResponseSchema = ErrorENDPOINTNOTFOUNDSchema

export const ErrorINTERNALERRORResponseSchema = ErrorINTERNALERRORSchema

export const ErrorPROJECTNEEDSSTAGINGResponseSchema = ErrorPROJECTNEEDSSTAGINGSchema

export const ErrorPROJECTNOTFOUNDResponseSchema = ErrorPROJECTNOTFOUNDSchema

export const ErrorRATELIMITEDResponseSchema = ErrorRATELIMITEDSchema

export const ErrorREGISTRYINVALIDResponseSchema = ErrorREGISTRYINVALIDSchema

export const ErrorREGISTRYNOTFOUNDResponseSchema = ErrorREGISTRYNOTFOUNDSchema

export const ErrorSPECFILEEMPTYResponseSchema = ErrorSPECFILEEMPTYSchema

export const ErrorSPECIDDUPLICATEResponseSchema = ErrorSPECIDDUPLICATESchema

export const ErrorSPECIDINVALIDResponseSchema = ErrorSPECIDINVALIDSchema

export const ErrorSPECINVALIDResponseSchema = ErrorSPECINVALIDSchema

export const ErrorSPECINVALIDSCHEMAResponseSchema = ErrorSPECINVALIDSCHEMASchema

export const ErrorSPECNOTFOUNDResponseSchema = ErrorSPECNOTFOUNDSchema

export const ErrorSPECTIMEOUTResponseSchema = ErrorSPECTIMEOUTSchema

export const ErrorSPECVERSIONNOTFOUNDResponseSchema = ErrorSPECVERSIONNOTFOUNDSchema

export const ErrorUNEXPECTEDERRORResponseSchema = ErrorUNEXPECTEDERRORSchema

export const ErrorVERSIONCANTDEMOTESTABLEResponseSchema = ErrorVERSIONCANTDEMOTESTABLESchema

export const ErrorVERSIONCANTREMOVESTABLEResponseSchema = ErrorVERSIONCANTREMOVESTABLESchema

export const ErrorVERSIONDUPLICATEResponseSchema = ErrorVERSIONDUPLICATESchema

export const ErrorVERSIONEMPTYResponseSchema = ErrorVERSIONEMPTYSchema

export const ErrorVERSIONFORKEMPTYResponseSchema = ErrorVERSIONFORKEMPTYSchema

export const ErrorVERSIONFORKNOTFOUNDResponseSchema = ErrorVERSIONFORKNOTFOUNDSchema

export const ErrorVERSIONINVALIDResponseSchema = ErrorVERSIONINVALIDSchema

export const ErrorVERSIONNOTFOUNDResponseSchema = ErrorVERSIONNOTFOUNDSchema
